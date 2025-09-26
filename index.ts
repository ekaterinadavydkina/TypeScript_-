// Обобщенная функция findElement
function findElement<T>(array: T[], element: T): number {
    return array.indexOf(element);
  }
  
  // Обобщенная функция mergeObjects
  function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    const result: any = { ...obj1 };
  
    for (const key in obj2) {
        if (Object.prototype.hasOwnProperty.call(obj2, key)) {
        if (result.hasOwnProperty(key)) {
          
          if (typeof result[key] === 'string' && typeof obj2[key] === 'string') {
            result[key] = `${result[key]} ${obj2[key]}`;
          } else if (Array.isArray(result[key]) && Array.isArray(obj2[key])) {
            result[key] = [...result[key], ...obj2[key]];
          } else {
            
            result[key] = obj2[key];
          }
        } else {
          result[key] = obj2[key];
        }
      }
    }
    return result;
  }
  
  // Примеры использования
  
  // findElement
  const numbers = [1, 2, 3, 4, 5];
  const target = 3;
  const index = findElement(numbers, target);
  console.log(`Индекс элемента ${target} в массиве: ${index}`); 
  
  //  mergeObjects
  const person1 = { name: 'Alice', age: 30 };
  const person2 = { age: 25, city: 'New York' };
  const mergedPerson = mergeObjects(person1, person2);
  console.log(mergedPerson); 
  
 