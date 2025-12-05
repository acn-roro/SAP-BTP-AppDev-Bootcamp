namespace BTPproject;

entity Students{
    key ID : UUID; //unique identifier
    firstName : String;
    lastName : String;
    email : String;
    age : Integer;
}

entity Division_Numbers{
    key ID : UUID;
    firstNumber : Integer;
    secondNumber : Integer;
    quotient : Integer;
}