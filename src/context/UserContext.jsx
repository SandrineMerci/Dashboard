import { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([
   {
    name: "Grace Mbabazi",
    email: "gmbabazi@huza.com",
    password:"123",
    role: "Admin",
    status: "Active",
    lastLogin: "2 hours ago"
  },
  {
    name: "Erica Niyonsaba",
    email: "ericaniyonsaba@huza.com",
    password:"123",
    role: "Manager",
    status: "Active",
    lastLogin: "5 hours ago"
  },
  {
    name: "Jeanne Mugisha",
    email: "jmugisha@huza.com",
    password:"123",
    role: "Staff",
    status: "Active",
    lastLogin: "1 day ago"
  },
  {
    name: "Diana Uwase",
    email: "dianauwase@huza.com",
    password:"123",
    role: "Staff",
    status: "inactive",
    lastLogin: "3 days ago"
  },
  {
    name: "Alexia Uwimana",
    email: "auwimana@huza.com",
    password:"123",
    role: "Staff",
    status: "Active",
    lastLogin: "8 hours ago"
  },
  {
    name: "Chantal Ingabire",
    email: "cingabire@huza.com",
    password:"123",
    role: "Manager",
    status: "Active",
    lastLogin: "30 min ago"
  },
  {
    name: "Patrick Habimana",
    email: "phabimana@huza.com",
    password:"123",
    role: "Staff",
    status: "Active",
    lastLogin: "2 days ago"
  },
  {
    name: "Aliane Ishimwe",
    email: "aishimwe@huza.com",
    password:"123",
    role: "Staff",
    status: "Active",
    lastLogin: "4 hours ago"
  },
  {
    name: "Samuella Nkurunziza",
    email: "snkurunziza@huza.com",
    password:"123",
    role: "Admin",
    status: "Active",
    lastLogin: "1 hour ago"
  },
  {
    name: "Claude Mukama",
    email: "cmukama@huza.com",
    password:"123",
    role: "Staff",
    status: "inactive",
    lastLogin: "1 week ago"
  }
  ]);

  return (
    <UserContext.Provider value={{ users, setUsers }}>
      {children}
    </UserContext.Provider>
  );
};