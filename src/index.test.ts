import assert from "node:assert";

import { beforeEach, describe, it, test } from "vitest";

import {
  createServiceContainer,
  createServiceSpecBuilder,
  ServiceCircularReferenceError,
  type ServiceContainer,
  type ServiceId,
  type ServiceSpec,
  UnknownServiceError
} from ".";

interface Driver {
  getName(): string;
}

interface Car {
  getDriverName(): string;
}

interface MyService {
  serviceName: string;
}

interface ServiceA {
  serviceName: string;
  serviceB?: { serviceName: string };
  serviceC?: { serviceName: string };
  setServiceB(serviceB: { serviceName: string }): void;
}

interface HeadTail {
  head?: string;
  tail: string;
}

interface InjectedService {
  serviceName: string;
  baseServiceName?: string;
}

test("service container resolves dependencies", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<Car>(
    "car",
    (container: ServiceContainer) =>
      new (class CarImpl implements Car {
        constructor(private readonly driver: Driver) {}

        getDriverName(): string {
          return this.driver.getName();
        }
      })(container.get<Driver>("driver"))
  );
  specBuilder.set<Driver>(
    "driver",
    () =>
      new (class implements Driver {
        getName(): string {
          return "Michael Schumacher";
        }
      })()
  );

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.strictEqual(serviceContainer.get<Car>("car").getDriverName(), "Michael Schumacher");
});

test("shared service instances are the same", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<MyService>("myService", () => ({ serviceName: "My service" }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  const myServiceInstance1 = serviceContainer.get<MyService>("myService");
  const myServiceInstance2 = serviceContainer.get<MyService>("myService");

  assert.strictEqual(myServiceInstance1, myServiceInstance2);
});

describe("scoped service instances", () => {
  let ctx: object;
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<MyService>("myScopedService", () => ({ serviceName: "My scoped service" })).scoped(() => ctx);

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  beforeEach(() => {
    ctx = Object.create(null);
  });

  it("should be the same within one scope", () => {
    const myScopedServiceInstance1 = serviceContainer.get<MyService>("myScopedService");
    const myScopedServiceInstance2 = serviceContainer.get<MyService>("myScopedService");

    assert.strictEqual(myScopedServiceInstance1, myScopedServiceInstance2);
  });

  it("should be different from different scopes", () => {
    const myScopedServiceInstance1 = serviceContainer.get<MyService>("myScopedService");
    ctx = Object.create(null);
    const myScopedServiceInstance2 = serviceContainer.get<MyService>("myScopedService");

    assert.notStrictEqual(myScopedServiceInstance1, myScopedServiceInstance2);
  });
});

test("transient service instances are different", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<MyService>("myService", () => ({ serviceName: "My service" })).transient();

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  const myServiceInstance1 = serviceContainer.get<MyService>("myService");
  const myServiceInstance2 = serviceContainer.get<MyService>("myService");

  assert.notStrictEqual(myServiceInstance1, myServiceInstance2);
});

test("setter and property injection works", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder
    .set<ServiceA>(
      "serviceA",
      () =>
        new (class implements ServiceA {
          serviceName = "My service A";

          serviceB?: { serviceName: string };

          serviceC?: { serviceName: string };

          setServiceB(serviceB: { serviceName: string }): void {
            this.serviceB = serviceB;
          }
        })()
    )
    .withInjector((service, container) => {
      service.setServiceB(container.get<{ serviceName: string }>("serviceB"));
      // eslint-disable-next-line no-param-reassign
      service.serviceC = container.get<{ serviceName: string }>("serviceC");
    });
  specBuilder.set<{ serviceName: string }>("serviceB", () => ({ serviceName: "My service B" }));
  specBuilder.set<{ serviceName: string }>("serviceC", () => ({ serviceName: "My service C" }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.deepEqual(serviceContainer.get<ServiceA>("serviceA"), {
    serviceName: "My service A",
    serviceB: { serviceName: "My service B" },
    serviceC: { serviceName: "My service C" }
  });
});

test("retrieving of unknown service throws exception", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<MyService>("someService", () => ({ serviceName: "Some service" }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.throws(
    () => {
      serviceContainer.get("asdf2qwefdsvc23e");
    },
    {
      id: "asdf2qwefdsvc23e",
      name: "UnknownServiceError",
      message: 'unknown service "asdf2qwefdsvc23e"'
    }
  );
});

test("circular dependencies detected", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<{ serviceName: string; serviceB: string }>("serviceA", container => ({
    serviceName: "My service A",
    serviceB: container.get<{ serviceName: string }>("serviceB").serviceName
  }));
  specBuilder.set<{ serviceName: string; serviceB: string }>("serviceB", container => ({
    serviceName: "My service B",
    serviceB: container.get<{ serviceName: string }>("serviceC").serviceName
  }));
  specBuilder.set<{ serviceName: string; serviceB: string }>("serviceC", container => ({
    serviceName: "My service C",
    serviceB: container.get<{ serviceName: string }>("serviceA").serviceName
  }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.throws(
    () => {
      serviceContainer.get("serviceA");
    },
    {
      id: "serviceA",
      name: "ServiceCircularReferenceError",
      message: "circular dependency detected: serviceA -> serviceB -> serviceC -> serviceA"
    }
  );
});

test("circular dependencies can be prevented with setter or property injection", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<HeadTail>("head", container => ({ head: "head", tail: container.get<HeadTail>("tail").tail }));
  specBuilder
    .set<HeadTail>("tail", () => ({ head: undefined, tail: "tail" }))
    .withInjector((service, container) => {
      // eslint-disable-next-line no-param-reassign
      service.head = container.get<HeadTail>("head").head;
    });

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.deepEqual(serviceContainer.get<HeadTail>("tail"), { head: "head", tail: "tail" });
});

test("shared service is not cached when its injector throws", () => {
  let factoryCalls = 0;

  const specBuilder = createServiceSpecBuilder();
  specBuilder
    .set<MyService>("brokenInjection", () => {
      factoryCalls += 1;
      return { serviceName: "broken" };
    })
    .withInjector(() => {
      throw new Error("inject boom");
    });

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.throws(() => serviceContainer.get("brokenInjection"), { message: "inject boom" });
  // the half-injected instance must not stay cached: factory runs again
  assert.throws(() => serviceContainer.get("brokenInjection"), { message: "inject boom" });
  assert.strictEqual(factoryCalls, 2);
});

test("scoped service is not cached for the context when its injector throws", () => {
  const ctx: object = Object.create(null);
  let factoryCalls = 0;

  const specBuilder = createServiceSpecBuilder();
  specBuilder
    .set<MyService>("brokenScoped", () => {
      factoryCalls += 1;
      return { serviceName: "broken scoped" };
    })
    .scoped(() => ctx)
    .withInjector(() => {
      throw new Error("scoped inject boom");
    });

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.throws(() => serviceContainer.get("brokenScoped"), { message: "scoped inject boom" });
  assert.throws(() => serviceContainer.get("brokenScoped"), { message: "scoped inject boom" });
  assert.strictEqual(factoryCalls, 2);
});

test("has reports registered services regardless of instantiation", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<MyService>("known", () => ({ serviceName: "known" }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  // registered but not yet created
  assert.strictEqual(serviceContainer.has("known"), true);
  serviceContainer.get("known");
  assert.strictEqual(serviceContainer.has("known"), true);

  assert.strictEqual(serviceContainer.has("unknown"), false);
});

test("transient service injector cannot recurse into itself", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder
    .set<MyService>("loop", () => ({ serviceName: "loop" }))
    .transient()
    .withInjector((service, container) => {
      container.get<MyService>("loop");
    });

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.throws(() => serviceContainer.get("loop"), {
    name: "ServiceCircularReferenceError",
    message: "circular dependency detected: loop -> loop"
  });
});

test("failed factory does not leave the service in loading state", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<MyService>("broken", () => {
    throw new Error("factory boom");
  });

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.throws(() => serviceContainer.get("broken"), { message: "factory boom" });

  // second attempt must throw the original factory error, not a false circular reference
  assert.throws(() => serviceContainer.get("broken"), { name: "Error", message: "factory boom" });
});

test("object-style factory is supported", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<Car>("car", {
    create: container => {
      const driver = container.get<Driver>("driver");
      return {
        getDriverName: () => driver.getName()
      };
    }
  });
  specBuilder.set<Driver>("driver", () => ({
    getName: () => "Michael Schumacher"
  }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.strictEqual(serviceContainer.get<Car>("car").getDriverName(), "Michael Schumacher");
});

test("object-style injector is supported", () => {
  const specBuilder = createServiceSpecBuilder();
  specBuilder
    .set<InjectedService>("injected", () => ({ serviceName: "injected" }))
    .withInjector({
      inject: (service, container) => {
        // eslint-disable-next-line no-param-reassign
        service.baseServiceName = container.get<InjectedService>("base").serviceName;
      }
    });
  specBuilder.set<InjectedService>("base", () => ({ serviceName: "base" }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.deepEqual(serviceContainer.get<InjectedService>("injected"), {
    serviceName: "injected",
    baseServiceName: "base"
  });
});

test("object-style context resolver is supported", () => {
  let currentCtx: object = Object.create(null);

  const specBuilder = createServiceSpecBuilder();
  specBuilder
    .set<MyService>("scopedByObject", () => ({ serviceName: "scoped by object" }))
    .scoped({
      resolveContext: () => currentCtx
    });

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  const instance1 = serviceContainer.get<MyService>("scopedByObject");
  const instance2 = serviceContainer.get<MyService>("scopedByObject");
  assert.strictEqual(instance1, instance2);

  currentCtx = Object.create(null);
  const instance3 = serviceContainer.get<MyService>("scopedByObject");
  assert.notStrictEqual(instance1, instance3);
});

test("transient services are injected on every retrieval", () => {
  let injections = 0;

  const specBuilder = createServiceSpecBuilder();
  specBuilder
    .set<MyService>("transientInjected", () => ({ serviceName: "transient" }))
    .transient()
    .withInjector(() => {
      injections += 1;
    });

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  const instance1 = serviceContainer.get<MyService>("transientInjected");
  const instance2 = serviceContainer.get<MyService>("transientInjected");

  assert.notStrictEqual(instance1, instance2);
  assert.strictEqual(injections, 2);
});

test("symbol service ids work with get", () => {
  const id: ServiceId = Symbol.for("greetedBySymbol");

  const specBuilder = createServiceSpecBuilder();
  specBuilder.set<MyService>(id, () => ({ serviceName: "by symbol" }));

  const spec: ServiceSpec = specBuilder.getServiceSpec();

  const serviceContainer: ServiceContainer = createServiceContainer(spec);

  assert.strictEqual(serviceContainer.get<MyService>(id).serviceName, "by symbol");
});

test("symbol service identifiers convert to strings correctly", () => {
  const serviceId: ServiceId = Symbol.for("someService");
  const referenceChain: ServiceId[] = [
    Symbol.for("someService"),
    Symbol.for("someAnotherService"),
    Symbol.for("someService")
  ];
  const serviceCircularReferenceError = new ServiceCircularReferenceError(serviceId, referenceChain);
  const unknownServiceError = new UnknownServiceError(serviceId);

  assert.equal(unknownServiceError.message, 'unknown service "Symbol(someService)"');

  assert.equal(
    serviceCircularReferenceError.message,
    "circular dependency detected: Symbol(someService) -> Symbol(someAnotherService) -> Symbol(someService)"
  );
});
