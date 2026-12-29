import { ClassUtil } from "../ClassUtil";

describe('ClassUtil', () => {
  test('preserves unsafe integer literals of either sign', () => {
    expect(ClassUtil.toSimpleObject("9007199254740991")).toBe(Number.MAX_SAFE_INTEGER);
    expect(ClassUtil.toSimpleObject("-9007199254740991")).toBe(Number.MIN_SAFE_INTEGER);
    expect(ClassUtil.toSimpleObject("9007199254740993")).toBe("9007199254740993");
    expect(ClassUtil.toSimpleObject("-9007199254740993")).toBe("-9007199254740993");
    expect(ClassUtil.toSimpleObject("0x2000000000000e")).toBe("0x2000000000000e");
  });

  test('parses scientific notation as numbers with or without a decimal point', () => {
    for (const value of ["1e16", "-1e16", "1.0e16", "1E22", "1e+16"])
      expect(ClassUtil.toSimpleObject(value)).toBe(Number(value));
  });
  
  test('testToSimpleObjectWithoutType', () => {
    expect(ClassUtil.toSimpleObject("1")).toBe(1);
    expect(ClassUtil.toSimpleObject("1000000000000")).toBe(1000000000000);

    expect(ClassUtil.toSimpleObject("1.0")).toBe(1.0);
    expect(ClassUtil.toSimpleObject("true")).toBe(true);
    expect(ClassUtil.toSimpleObject("false")).toBe(false);
    expect(ClassUtil.toSimpleObject("0x11")).toBe(0x11);
    expect(ClassUtil.toSimpleObject("0X11")).toBe(0X11);
    expect(ClassUtil.toSimpleObject("1.1.1.1")).toBe("1.1.1.1");
  });
});
