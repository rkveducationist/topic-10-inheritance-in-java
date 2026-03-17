const questions = [

/* =========================
MCQ QUESTIONS
========================= */

{
type:"mcq",
question:"What is inheritance in Java?",
options:[
"Acquiring properties of parent class",
"Creating objects",
"Using loops",
"Using arrays"
],
answer:"Acquiring properties of parent class",
hint:"Code reuse concept"
},

{
type:"mcq",
question:"Which keyword is used for inheritance?",
options:["extends","implements","inherits","using"],
answer:"extends",
hint:"class Child extends Parent"
},

{
type:"mcq",
question:"What is parent class also called?",
options:["Superclass","Subclass","Child class","Object"],
answer:"Superclass",
hint:"Base class"
},

{
type:"mcq",
question:"What is child class also called?",
options:["Subclass","Superclass","Parent","Main class"],
answer:"Subclass",
hint:"Derived class"
},

{
type:"mcq",
question:"What is main benefit of inheritance?",
options:[
"Code reuse",
"Faster execution",
"Memory saving",
"Compilation"
],
answer:"Code reuse",
hint:"Avoid duplicate code"
},

{
type:"mcq",
question:"Can child class access public members of parent?",
options:["Yes","No","Sometimes","Depends"],
answer:"Yes",
hint:"Public is accessible"
},

{
type:"mcq",
question:"Which type of inheritance is not supported in Java (classes)?",
options:[
"Multiple inheritance",
"Single inheritance",
"Multilevel inheritance",
"Hierarchical inheritance"
],
answer:"Multiple inheritance",
hint:"Classes cannot extend multiple classes"
},

{
type:"mcq",
question:"What is multilevel inheritance?",
options:[
"Class inherits from another derived class",
"One parent many children",
"Many parents one child",
"No inheritance"
],
answer:"Class inherits from another derived class",
hint:"A → B → C"
},

{
type:"mcq",
question:"What is hierarchical inheritance?",
options:[
"One parent many child classes",
"Many parents one child",
"Loop",
"Array"
],
answer:"One parent many child classes",
hint:"A → B, C, D"
},

{
type:"mcq",
question:"Which class is inherited by all classes in Java?",
options:["Object","Main","System","String"],
answer:"Object",
hint:"Top-level class"
},

/* =========================
CODING QUESTIONS
========================= */

{
type:"code",
question:"Create a parent class Animal with method sound() and inherit it in Dog class",

required:["class","extends","system.out.println","new"],

hint:"Dog extends Animal",

solution:`class Animal {
  void sound(){
    System.out.println("Animal makes sound");
  }
}

class Dog extends Animal {
  public static void main(String[] args){
    Dog d = new Dog();
    d.sound();
  }
}`
},

{
type:"code",
question:"Create a parent class Person with variable name and print it using child class",

required:["class","extends","system.out.println","new"],

hint:"Access parent variable",

solution:`class Person {
  String name = "Ravi";
}

class Student extends Person {
  public static void main(String[] args){
    Student s = new Student();
    System.out.println(s.name);
  }
}`
},

{
type:"code",
question:"Create parent class with method display() and override it in child class",

required:["class","extends","system.out.println"],

hint:"Same method name",

solution:`class Parent {
  void display(){
    System.out.println("Parent method");
  }
}

class Child extends Parent {
  void display(){
    System.out.println("Child method");
  }

  public static void main(String[] args){
    Child c = new Child();
    c.display();
  }
}`
},

{
type:"code",
question:"Create multilevel inheritance example (A → B → C)",

required:["class","extends","system.out.println"],

hint:"Chain inheritance",

solution:`class A {
  void showA(){
    System.out.println("Class A");
  }
}

class B extends A {
  void showB(){
    System.out.println("Class B");
  }
}

class C extends B {
  public static void main(String[] args){
    C obj = new C();
    obj.showA();
    obj.showB();
  }
}`
},

{
type:"code",
question:"Create hierarchical inheritance example",

required:["class","extends","system.out.println"],

hint:"One parent multiple children",

solution:`class Parent {
  void show(){
    System.out.println("Parent class");
  }
}

class Child1 extends Parent {
}

class Child2 extends Parent {
}

class Demo {
  public static void main(String[] args){
    Child1 c1 = new Child1();
    Child2 c2 = new Child2();

    c1.show();
    c2.show();
  }
}`
},

{
type:"code",
question:"Create class Vehicle and inherit it in Car and print method",

required:["class","extends","system.out.println","new"],

hint:"Car extends Vehicle",

solution:`class Vehicle {
  void run(){
    System.out.println("Vehicle is running");
  }
}

class Car extends Vehicle {
  public static void main(String[] args){
    Car c = new Car();
    c.run();
  }
}`
}

]