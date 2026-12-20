[**vorarbeiter**](../README.md)

***

[vorarbeiter](../README.md) / ServiceSpecBuilderImpl

# Class: ServiceSpecBuilderImpl

Defined in: [src/index.ts:249](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L249)

## Implements

- [`ServiceSpecBuilder`](../interfaces/ServiceSpecBuilder.md)

## Constructors

### Constructor

> **new ServiceSpecBuilderImpl**(): `ServiceSpecBuilderImpl`

#### Returns

`ServiceSpecBuilderImpl`

## Methods

### getServiceSpec()

> **getServiceSpec**(): [`ServiceSpec`](../interfaces/ServiceSpec.md)

Defined in: [src/index.ts:259](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L259)

#### Returns

[`ServiceSpec`](../interfaces/ServiceSpec.md)

#### Implementation of

[`ServiceSpecBuilder`](../interfaces/ServiceSpecBuilder.md).[`getServiceSpec`](../interfaces/ServiceSpecBuilder.md#getservicespec)

***

### set()

> **set**\<`T`\>(`id`, `factory`): [`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md)\<`T`\>

Defined in: [src/index.ts:252](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L252)

#### Type Parameters

##### T

`T`

#### Parameters

##### id

[`ServiceId`](../type-aliases/ServiceId.md)

##### factory

[`ServiceFactoryDefinition`](../type-aliases/ServiceFactoryDefinition.md)\<`T`\>

#### Returns

[`ServiceDefinitionBuilder`](../interfaces/ServiceDefinitionBuilder.md)\<`T`\>

#### Implementation of

[`ServiceSpecBuilder`](../interfaces/ServiceSpecBuilder.md).[`set`](../interfaces/ServiceSpecBuilder.md#set)
