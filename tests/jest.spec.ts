
describe("numbers", function () {
  test("compare numbers to be equal", function () {
    expect(2 + 2).toBe(4);
  });

  it("should be greater than", function () {
    expect(2).toBeGreaterThan(1);
  });

  it("should be less than", function () {
    expect(1).toBeLessThan(2);
  });
  it("should be close to", function(){
    expect(0.1+0.2).toBeCloseTo(0.3);
  })
});

describe("strings", function () {
  it("should be equal", function () {
    expect("abc").toBe("abc");
  });

  it("should contain substring", function () {
    expect("abc").toContain("ab");
  });

  it("should match regular expression", function () {
    expect("abc").toMatch(/ab/);
  });
});

describe("arrays", function () {
  it("should contain an elemnt and return its index", function () {
    expect([1, 2, 3].indexOf(2)).toBe(1);
  });
});

describe("arrays", function () {
  it("shouldn't contain an elemnt and return -1", function () {
    expect([1, 2, 3].indexOf(5)).toEqual(-1);
  });

  it("should return 3 for array of three elements", function () {
    expect([1, 2, 3]).toHaveLength(3);
  });

  it("should return 0 for empty array", function () {
    expect([]).toHaveLength(0);
  });

  it("should be equal to another array", function () {
    expect([1, 2, 3]).toEqual([1, 2, 3]);
  });

  it("should be equal to another nested array", function () {
    expect([1, [2, 3]]).toEqual([1, [2, 3]]);
  });

  it("shouldn't be equal to different array", function () {
    expect([5, [2, 3]]).not.toEqual([1, [2, 3]]);
  });

  it("should contain an element", function(){
    expect([1,2,3]).toContain(2);
  });

 it("should be an array", function () {
  expect([1, 2, 3]).toBeInstanceOf(Array);
});


});


describe("objects", function () {
  it("should be equal", function () {
    expect({ name: "Any" }).toEqual({ name: "Any" });
  });
});

describe("objects", function () {
  it("should have property", function () {
    expect({ name: "Test", date: "22/12/2026" }).toHaveProperty("name");
  });
});

describe("objects", function () {
  it("should compare nested objects", function () {
    expect({
      user: {
        name: "Any",
        age: "18",
      },
    }).toEqual({
      user: {
        name: "Any",
        age: "18",
      },
    });
  });
  describe("other checks", function(){
    it("should be truthy", function(){
        expect("abc").toBeTruthy();
        expect(1).toBeTruthy();
        expect(true).toBeTruthy();
    })
});

    describe("other checks", function(){
    it("should be falsy", function(){
        expect("abc").toBeFalsy();
        expect(1).toBeFalsy();
        expect(true).toBeFalsy();
    })
  })

  it("should be null", function(){
    expect(null).toBeNull();
  });

  it("should be defined", function(){
    expect("abc").toBeDefined();
  });
});
