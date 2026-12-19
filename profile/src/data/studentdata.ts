export interface Student {
  name: string;
  roll: string;
  course: string;
  email: string;
  phone: string;
  photo: string;
  username:string;
  password:string;
}

export const studentsList: Student[] = [
  { name: 'Arun', roll: '101', course: 'BCA', email: 'arun@mail.com', phone: '9876543210', photo: 'https://via.placeholder.com/100',username:'arun',password:'1234' },
  { name: 'Priya', roll: '102', course: 'B.Sc CS', email: 'priya@mail.com', phone: '9123456780', photo: 'https://via.placeholder.com/100',username:'priya',password:'5678' },
];