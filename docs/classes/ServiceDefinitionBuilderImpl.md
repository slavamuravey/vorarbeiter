[**vorarbeiter**](../README.md)

***

[vorarbeiter](../README.md) / ServiceDefinitionBuilderImpl

# Class: ServiceDefinitionBuilderImpl\<T\>

Defined in: [src/index.ts:206](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L206)

## Type Parameters

### T

`T`

## Implements

- [`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md)\<`T`\>

## Constructors

### Constructor

> **new ServiceDefinitionBuilderImpl**\<`T`\>(`factory`): `ServiceDefinitionBuilderImpl`\<`T`\>

Defined in: [src/index.ts:211](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L211)

#### Parameters

##### factory

[`ServiceFactoryDefinition`](../type-aliases/ServiceFactoryDefinition.md)\<`T`\>

#### Returns

`ServiceDefinitionBuilderImpl`\<`T`\>

## Methods

### getServiceDefinition()

> **getServiceDefinition**(): [`ServiceDefinition`](../interfaces/ServiceDefinition.md)\<`T`\>

Defined in: [src/index.ts:235](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L235)

#### Returns

[`ServiceDefinition`](../interfaces/ServiceDefinition.md)\<`T`\>

#### Implementation of

[`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md).[`getServiceDefinition`](../interfaces/ServiceDefinitionBuilder.md#getservicedefinition)

***

### scoped()

> **scoped**(`contextResolver`): `ServiceDefinitionBuilderImpl`\<`T`\>

Defined in: [src/index.ts:225](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L225)

#### Parameters

##### contextResolver

[`ContextResolverDefinition`](../type-aliases/ContextResolverDefinition.md)

#### Returns

`ServiceDefinitionBuilderImpl`\<`T`\>

#### Implementation of

[`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md).[`scoped`](../interfaces/ServiceDefinitionBuilder.md#scoped)

***

### shared()

> **shared**(): `ServiceDefinitionBuilderImpl`\<`T`\>

Defined in: [src/index.ts:215](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L215)

#### Returns

`ServiceDefinitionBuilderImpl`\<`T`\>

#### Implementation of

[`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md).[`shared`](../interfaces/ServiceDefinitionBuilder.md#shared)

***

### transient()

> **transient**(): `ServiceDefinitionBuilderImpl`\<`T`\>

Defined in: [src/index.ts:220](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L220)

#### Returns

`ServiceDefinitionBuilderImpl`\<`T`\>

#### Implementation of

[`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md).[`transient`](../interfaces/ServiceDefinitionBuilder.md#transient)

***

### withInjector()

> **withInjector**(`injector`): `ServiceDefinitionBuilderImpl`\<`T`\>

Defined in: [src/index.ts:230](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L230)

#### Parameters

##### injector

[`ServiceInjectorDefinition`](../type-aliases/ServiceInjectorDefinition.md)\<`T`\>

#### Returns

`ServiceDefinitionBuilderImpl`\<`T`\>

#### Implementation of

[`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md).[`withInjector`](../interfaces/ServiceDefinitionBuilder.md#withinjector)
