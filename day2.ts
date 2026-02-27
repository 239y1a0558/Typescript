


function calculate(data: { length: number; breadth: number; height: number }): number {
  if (data.height === 0) {
    // perimeter of rectangle
    return 2 * (data.length + data.breadth);
  } else {
    // volume of cuboid
    return data.length * data.breadth * data.height;
  }
}

console.log(calculate({ length: 10, breadth: 5, height: 0 }));   // 30
console.log(calculate({ length: 4, breadth: 3, height: 2 }));    // 24
