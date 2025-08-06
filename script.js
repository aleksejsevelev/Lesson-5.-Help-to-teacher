let myStudents = [];
myStudents[0] = 'Иванов';
myStudents[1] = 'Петров';
myStudents[2] = 'Сидоров';
myStudents.push('Кузнецов', 'Аникина', 'Федоров');
myStudents.unshift('Синицина', 'Дмитриев', 'Щукинa');
myStudents.splice(5, 1, 'Кошкин');
myStudents.splice(1, 0, 'Красных');
myStudents.sort()
let ClassFiveA = myStudents.join('\n');
console.log(ClassFiveA);
