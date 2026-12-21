<p align="center">
  <img
      alt="Vorarbeiter"
      src="https://repository-images.githubusercontent.com/914847479/afa74c78-891d-4717-a0ca-9470ee294d63"
  />
</p>

[![CI](https://github.com/slavamuravey/vorarbeiter/actions/workflows/ci.yml/badge.svg)](https://github.com/slavamuravey/vorarbeiter/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/vorarbeiter.svg)](https://www.npmjs.com/package/vorarbeiter)

## A simple service container

### Installation

```shell
npm install vorarbeiter
```

### Basic usage

1. Create some services:

```typescript
interface Car {
  getDriverName(): string;
}

class CarImpl implements Car {
  constructor(private readonly driver: Driver) {}
  getDriverName() {
    return this.driver.getName();
  }
}

interface Driver {
  getName(): string;
}

class DriverImpl implements Driver {
  getName() {
    return "Michael Schumacher";
  }
}
```

2. Explain to the _Service Container_ how to create services. Use factories for this:

```typescript
class CarFactory implements ServiceFactory<Car> {
  create(container: ServiceContainer): CarImpl {
    const driver = container.get<Driver>("driver");
    return new CarImpl(driver);
  }
}
```

3. Create a _Service Specification_:

```typescript
import { createServiceSpecBuilder } from "vorarbeiter";

const specBuilder = createServiceSpecBuilder();

specBuilder.set("car", new CarFactory());
specBuilder.set("driver", () => new DriverImpl());

const spec = specBuilder.getServiceSpec();
```

If creating a service is trivial, as for `driver`, we can simply pass a function as a factory.
A factory function receives the `ServiceContainer` as its parameter; a class-based factory receives it in its `create` method.

4. Create a _Service Container_ with this _Service Specification_:

```typescript
import { createServiceContainer } from "vorarbeiter";

const serviceContainer = createServiceContainer(spec);
```

5. Get some service and call its method:

```typescript
const car = serviceContainer.get<Car>("car");

console.log(car.getDriverName());
```

6. Get string "Michael Schumacher".

### Checking service availability

The container can tell whether a service is registered:

```typescript
serviceContainer.has("car"); // true
serviceContainer.has("unknownService"); // false
```

`has` reflects the service specification (whether the service is registered), not whether the service has already been instantiated.

### Service scope

#### Shared

By default, services have global scope. It means that the same service instance will be shared across the whole application.

Example:

```typescript
let serviceInstance1;
let serviceInstance2;
// In some part of our application we get a service
serviceInstance1 = serviceContainer.get("myService");
// In some another part of our application we get a service again
serviceInstance2 = serviceContainer.get("myService");

console.log(serviceInstance1 === serviceInstance2); // true
```

#### Scoped

Sometimes we need service uniqueness within a specific scope, for example, within one user request.
To do that, we should specify a _Context Resolver_ when configuring a _Service Specification_. The result resolved by the _Context Resolver_ should be **any object**.
To imitate a situation when we have two different contexts, we can use AsyncLocalStorage from the "node:async_hooks" package.

Example:

```typescript
const asyncLocalStorage = new AsyncLocalStorage<object>();
specBuilder
  .set("myScopedService", () => ({ serviceName: "Awesome service" }))
  .scoped(() => asyncLocalStorage.getStore()!);

const serviceContainer = createServiceContainer(specBuilder.getServiceSpec());

let scopedService1;
{
  let scopedService2;

  asyncLocalStorage.run({}, () => {
    scopedService1 = serviceContainer.get("myScopedService");
    scopedService2 = serviceContainer.get("myScopedService");
  });
  console.log(scopedService1 === scopedService2);
}

{
  let scopedService3;
  let scopedService4;
  asyncLocalStorage.run({}, () => {
    scopedService3 = serviceContainer.get("myScopedService");
    scopedService4 = serviceContainer.get("myScopedService");
  });
  console.log(scopedService1 === scopedService3);
  console.log(scopedService3 === scopedService4);
}

// Output:
// true
// false
// true
```

#### Transient

Sometimes we need to get a new instance of a service each time we get it.
To do this, we should make the service transient.

Example:

```typescript
const specBuilder = createServiceSpecBuilder();
specBuilder.set("myService", () => ({ serviceName: "My service" })).transient();

const spec = specBuilder.getServiceSpec();

const serviceContainer = createServiceContainer(spec);

console.log(serviceContainer.get("myService") === serviceContainer.get("myService")); // false
```

### Injection after service creation

The most common type of injection is constructor injection.
This type of injection occurs when creating a service.
But sometimes we want to inject after the service has been created.
To do this, we can specify a _Service Injector_ for the service:

```typescript
specBuilder
  .set("injectorService", () => {
    return new (class {
      car!: Car;
      driver!: Driver;
      setDriver(driver: Driver) {
        this.driver = driver;
      }
    })();
  })
  .withInjector((service, container) => {
    service.car = container.get<Car>("car");
    service.setDriver(container.get<Driver>("driver"));
  });
```

This way we can perform property and setter injection.

### Documentation

For complete API reference, see [API documentation](https://github.com/slavamuravey/vorarbeiter/blob/main/docs/README.md).
