[**vorarbeiter**](../README.md)

***

[vorarbeiter](../README.md) / ServiceDefinitionBuilder

# Interface: ServiceDefinitionBuilder\<T\>

Defined in: [src/index.ts:198](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L198)

## Type Parameters

### T

`T` = `unknown`

## Methods

### getServiceDefinition()

> **getServiceDefinition**(): [`ServiceDefinition`](ServiceDefinition.md)\<`T`\>

Defined in: [src/index.ts:203](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L203)

#### Returns

[`ServiceDefinition`](ServiceDefinition.md)\<`T`\>

***

### scoped()

> **scoped**(`contextResolver`): `ServiceDefinitionBuilder`\<`T`\>

Defined in: [src/index.ts:201](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L201)

#### Parameters

##### contextResolver

[`ContextResolverDefinition`](../type-aliases/ContextResolverDefinition.md)

#### Returns

`ServiceDefinitionBuilder`\<`T`\>

***

### shared()

> **shared**(): `ServiceDefinitionBuilder`\<`T`\>

Defined in: [src/index.ts:199](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L199)

#### Returns

`ServiceDefinitionBuilder`\<`T`\>

***

### transient()

> **transient**(): `ServiceDefinitionBuilder`\<`T`\>

Defined in: [src/index.ts:200](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L200)

#### Returns

`ServiceDefinitionBuilder`\<`T`\>

***

### withInjector()

> **withInjector**(`injector`): `ServiceDefinitionBuilder`\<`T`\>

Defined in: [src/index.ts:202](https://github.com/slavamuravey/vorarbeiter/blob/b2cc240d9a8a76c77fbc1410d5a786ddf3d27f7a/src/index.ts#L202)

#### Parameters

##### injector

[`ServiceInjectorDefinition`](../type-aliases/ServiceInjectorDefinition.md)\<`T`\>

#### Returns

`ServiceDefinitionBuilder`\<`T`\>
