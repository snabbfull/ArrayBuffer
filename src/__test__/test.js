import { ArrayBufferConverter, getBuffer } from "../index.js";

describe('ArrayBufferConverter', () => {
    test('should load buffer and convert to string', () => {
        const converter = new ArrayBufferConverter();
        const buffer = getBuffer();
        converter.load(buffer);
        const str = converter.toString();
        expect(str).toBe('{"data":{"user":{"id":1,"name":"Hitman","level":10}}}');
    });

    test('should throw error if buffer not loaded before toString', () => {
        const converter = new ArrayBufferConverter();
        expect(() => converter.toString()).toThrow('Buffer is not loaded');
    });

    test('should throw error if input is not ArrayBuffer', () => {
        const converter = new ArrayBufferConverter();
        expect(() => converter.load('not a buffer')).toThrow('Input must be an ArrayBuffer');
    });

    test('should parse JSON after conversion', () => {
        const converter = new ArrayBufferConverter();
        converter.load(getBuffer());
        const obj = JSON.parse(converter.toString());
        expect(obj.data.user).toEqual({ id: 1, name: 'Hitman', level: 10 });
    });
});