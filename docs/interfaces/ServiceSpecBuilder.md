[**vorarbeiter**](../README.md)

***

[vorarbeiter](../README.md) / ServiceSpecBuilder

# Interface: ServiceSpecBuilder

Defined in: [src/index.ts:244](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L244)

## Methods

### getServiceSpec()

> **getServiceSpec**(): [`ServiceSpec`](ServiceSpec.md)

Defined in: [src/index.ts:246](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L246)

#### Returns

[`ServiceSpec`](ServiceSpec.md)

***

### set()

> **set**\<`T`\>(`id`, `factory`): [`ServiceDefinitionBuilder`](ServiceDefinitionBuilder.md)\<`T`\>

Defined in: [src/index.ts:245](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L245)

#### Type Parameters

##### T

`T`

#### Parameters

##### id

[`ServiceId`](../type-aliases/ServiceId.md)

##### factory

[`ServiceFactoryDefinition`](../type-aliases/ServiceFactoryDefinition.md)\<`T`\>

#### Returns

[`ServiceDefinitionBuilder`](ServiceDefinitionBuilder.md)\<`T`\>
