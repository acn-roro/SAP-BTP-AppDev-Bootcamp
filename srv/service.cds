using BTPproject as my from '../db/schema';

service CatalogService {
    entity Students as projection on my.Students;

   function northwind() returns String;
} 

