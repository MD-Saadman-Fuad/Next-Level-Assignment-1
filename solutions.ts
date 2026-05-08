

const filterEvenNumbers = (numbers: number[]): number[] => {
    const evenNumbers = numbers.filter(num => num%2===0);
    return evenNumbers;
}



const reverseString = (Strings : string): string => {
    const reverseString = Strings.split('').reverse().join('');
    return reverseString;
}



type StringOrNumber = string | number;

function checkType (value: StringOrNumber): 'String' | 'Number' {
    if (typeof value === 'string') {
        return 'String';
    } else {
        return 'Number';
    }
}





const getProperty = <T, K extends keyof T>(object: T, key: K): T[K] => {
  return object[key];
}



interface Book {
  title: string;
  author: string;
  publishedYear: number;
}




function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    ...book,
    isRead: true,
  };
}



class Person {
  constructor(public name: string, public age: number) {}
}

class Student extends Person {
  constructor(name: string, age: number, public grade: string) {
    super(name, age);
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}





function getIntersection(
  firstNumbers: number[],
  secondNumbers: number[]
): number[] {

  const numbersInSecondArray = new Set(secondNumbers);
  const includedNumbers = new Set<number>();

  return firstNumbers.filter((number) => {
    if (!numbersInSecondArray.has(number) || includedNumbers.has(number)) {

      return false;
    }

    includedNumbers.add(number);

    return true;
  });
}