import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { AppHeader } from "../app-header/app-header";

@Component({
  selector: 'app-emp-grid',
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatSortModule, AppHeader],
  templateUrl: './app-emp-grid.html',
  styleUrl: './app-emp-grid.css',
})
export class AppEmpGrid {
employees = [
  {
    "name": "John",
    "id": 1,
    "dept": "IT",
    "address": { "city": "New York", "state": "NY" },
    "mobile": "123-456-7890",
    "mail": "test_john@test.com"
  },
  {
    "name": "Mary",
    "id": 2,
    "dept": "HR",
    "address": { "city": "Chicago", "state": "IL" },
    "mobile": "234-567-8901",
    "mail": "test_mary@test.com"
  },
  {
    "name": "David",
    "id": 3,
    "dept": "Finance",
    "address": { "city": "San Francisco", "state": "CA" },
    "mobile": "345-678-9012",
    "mail": "test_david@test.com"
  },
  {
    "name": "Sophia",
    "id": 4,
    "dept": "Marketing",
    "address": { "city": "Seattle", "state": "WA" },
    "mobile": "456-789-0123",
    "mail": "test_sophia@test.com"
  },
  {
    "name": "Michael",
    "id": 5,
    "dept": "IT",
    "address": { "city": "Austin", "state": "TX" },
    "mobile": "567-890-1234",
    "mail": "test_michael@test.com"
  },
  {
    "name": "Emma",
    "id": 6,
    "dept": "HR",
    "address": { "city": "Boston", "state": "MA" },
    "mobile": "678-901-2345",
    "mail": "test_emma@test.com"
  },
  {
    "name": "Daniel",
    "id": 7,
    "dept": "Sales",
    "address": { "city": "Denver", "state": "CO" },
    "mobile": "789-012-3456",
    "mail": "test_daniel@test.com"
  },
  {
    "name": "Olivia",
    "id": 8,
    "dept": "Support",
    "address": { "city": "Phoenix", "state": "AZ" },
    "mobile": "890-123-4567",
    "mail": "test_olivia@test.com"
  },
  {
    "name": "James",
    "id": 9,
    "dept": "Finance",
    "address": { "city": "Atlanta", "state": "GA" },
    "mobile": "901-234-5678",
    "mail": "test_james@test.com"
  },
  {
    "name": "Ava",
    "id": 10,
    "dept": "Marketing",
    "address": { "city": "Portland", "state": "OR" },
    "mobile": "012-345-6789",
    "mail": "test_ava@test.com"
  },
  {
    "name": "William",
    "id": 11,
    "dept": "IT",
    "address": { "city": "Dallas", "state": "TX" },
    "mobile": "111-222-3333",
    "mail": "test_william@test.com"
  },
  {
    "name": "Isabella",
    "id": 12,
    "dept": "HR",
    "address": { "city": "San Diego", "state": "CA" },
    "mobile": "222-333-4444",
    "mail": "test_isabella@test.com"
  },
  {
    "name": "Ethan",
    "id": 13,
    "dept": "Sales",
    "address": { "city": "Las Vegas", "state": "NV" },
    "mobile": "333-444-5555",
    "mail": "test_ethan@test.com"
  },
  {
    "name": "Mia",
    "id": 14,
    "dept": "Support",
    "address": { "city": "Orlando", "state": "FL" },
    "mobile": "444-555-6666",
    "mail": "test_mia@test.com"
  },
  {
    "name": "Alexander",
    "id": 15,
    "dept": "Finance",
    "address": { "city": "Minneapolis", "state": "MN" },
    "mobile": "555-666-7777",
    "mail": "test_alexander@test.com"
  },
  {
    "name": "Charlotte",
    "id": 16,
    "dept": "Marketing",
    "address": { "city": "Raleigh", "state": "NC" },
    "mobile": "666-777-8888",
    "mail": "test_charlotte@test.com"
  },
  {
    "name": "Benjamin",
    "id": 17,
    "dept": "IT",
    "address": { "city": "San Jose", "state": "CA" },
    "mobile": "777-888-9999",
    "mail": "test_benjamin@test.com"
  },
  {
    "name": "Amelia",
    "id": 18,
    "dept": "HR",
    "address": { "city": "Columbus", "state": "OH" },
    "mobile": "888-999-0000",
    "mail": "test_amelia@test.com"
  },
  {
    "name": "Henry",
    "id": 19,
    "dept": "Sales",
    "address": { "city": "Kansas City", "state": "MO" },
    "mobile": "999-000-1111",
    "mail": "test_henry@test.com"
  },
  {
    "name": "Ella",
    "id": 20,
    "dept": "Support",
    "address": { "city": "Madison", "state": "WI" },
    "mobile": "000-111-2222",
    "mail": "test_ella@test.com"
  }
];
}
