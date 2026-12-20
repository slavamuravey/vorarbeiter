[**vorarbeiter**](../README.md)

***

[vorarbeiter](../README.md) / ServiceContainerImpl

# Class: ServiceContainerImpl

Defined in: [src/index.ts:66](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L66)

## Implements

- [`ServiceContainer`](../interfaces/ServiceContainer.md)

## Constructors

### Constructor

> **new ServiceContainerImpl**(`spec`): `ServiceContainerImpl`

Defined in: [src/index.ts:71](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L71)

#### Parameters

##### spec

[`ServiceSpec`](../interfaces/ServiceSpec.md)

#### Returns

`ServiceContainerImpl`

## Methods

### get()

> **get**\<`T`\>(`id`): `T`

Defined in: [src/index.ts:73](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L73)

#### Type Parameters

##### T

`T`

#### Parameters

##### id

[`ServiceId`](../type-aliases/ServiceId.md)

#### Returns

`T`

#### Implementation of

[`ServiceContainer`](../interfaces/ServiceContainer.md).[`get`](../interfaces/ServiceContainer.md#get)

***

### has()

> **has**(`id`): `boolean`

Defined in: [src/index.ts:145](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L145)

#### Parameters

##### id

[`ServiceId`](../type-aliases/ServiceId.md)

#### Returns

`boolean`

#### Implementation of

[`ServiceContainer`](../interfaces/ServiceContainer.md).[`has`](../interfaces/ServiceContainer.md#has)
