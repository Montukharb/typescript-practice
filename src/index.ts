let names: string = "helo world";
let signal: boolean = true;
let signal2: boolean = false; //explicit type declartion
let str = "hello dual window"; //implicit type declartion  : string

function recurrsion(n: number): number {
  if (n <= 1)
    return 1;
  return n + recurrsion(n - 1);
}
let output = recurrsion(5);
console.log(names, output);

//any type example
let value: any = [10, 'use', [45, 'word'], { country: "India" }]

console.log(value);
//in this example see we can store any thing in value variable can't throw any error;
// But can't recommended

//unknown type = is a alternative of any type it is stored all type data in one variable but can't work directly before using any function check its data type;

let unk: unknown = 'India-Australia-japan';
// unk = 40;
console.log(unk); //no error print stored data
//but we can't perform any task before checking data type

// const unkupr:string = unk.toUpperCase;
//throw error;

if (typeof unk === 'string') {
  console.log(unk.toUpperCase() + "String lenght = " + unk.length);
}

//never type example
let throwerr = (msg: string): never => {
  throw new Error(msg);
}
try {
  console.log(throwerr("This function can't reurn any value never"));
} catch (err) {
  console.error(err);
}
console.log("clean working");
//never use only when we never expected return value or infinite time loop excecute , throw error;

//undefined & null example
let text:undefined|null = undefined;   
console.log(typeof text); 
let text2:undefined|null = null;   
console.log(typeof null); //return object 

const arr:readonly number[] = [10,20,30];
// arr.push(40); //readonly keyword can prevent arrays from being changed
console.log(arr)

//array destructuring
const arr2:readonly string[] = ['drink','drunk','drunks'];
let [x,y,z] = arr2;
console.log(x);
console.log(y);
console.log(z);

//tuples are same as an array the difference is typle are strongley typed each data type each variable

const tuple:readonly [number,string,string[]] = [1,'hello',["a","b","c"]];
// tuple.push(10); throw error because typle is readonly and we can't change it 
console.log(tuple);

//object type with index signature 
//index signature can be used for objects without a defined list of properties. {[index:string]:string|number}
let obj:{[index:string]:string|number} = {
  name:"Lorem ipsum",
  email:"loremipsum@gmail.com",
  phone:461-445-4456,
  address:"Villa F-40 Near Curis Market"
}

console.log(obj['address'])

//example with a optional property

let optionalex:{name:string,email:string,phone:number,address:string,std ?:string|number} = {
  name:"Dollar dusiam",
  email:"dollardusiam@gmail.com",
  phone:461-445-4456,
  address:"Villa F-41 Near Curis Rear Market "
}

console.log(optionalex.std)  //std key property is undefined but can't throw error we have declared optional property

optionalex.std = '+945-412-85';
console.log(optionalex); //no err perfect work

//TypeScript Enums 
//An enum is a special class that represents a group of constants unchangeable variable with string and numeric flavours value hold let's see example

enum Direction {
  NORTH,
  EAST,
  SOUTH,
  WEST
}
let dir_code:number = Direction.NORTH;
console.log(dir_code);

//lets see another example change couter value starting point

enum Sub_Direction {
  NORTH_EAST = 1,
  NORTH_WEST,
  SOUTH_EAST,
  SOUTH_WEST,
}
console.log(`Sub direction code = ${Sub_Direction.NORTH_WEST}`)

//let's see last one string holding example
enum ProperDir {
  NORTH = 'NORTH',
  EAST = 'EAST',
  SOUTH = 'SOUTH',
  WEST = 'WEST',
}
console.log(`Proper Direction value = ${ProperDir.EAST}`);

//type aliases and interface

type carName = string;
type carType = string;
type carYear = number;

type car = {
  Name:carName
  type:carType
  year:carYear
}

const vechile:car ={
  Name:'Alto',
  type:'sedans',
  year:2025
}
console.log(vechile);

type chesis = {
  model?:number
  chesistype?:string,
  otherinfo?:string|number
}

type secuniversal = chesis & car & {fuelefficiency:boolean};
//this is example of type aliases and intersection types

//interface example perfect using case object and unknown api's data stored
interface firm {
  Name:string,
  Size:number|string,
  email:string,
}
interface other {
  estimated_budget?:number
  address?:string,
  contact?:string|number
}
interface alldetails extends firm , other {};


const company:other & firm & { employeeSize?:number} = {
   Name:'sata cables',
   Size:'Medium',
   email:'cablesata@gmail.com',
}

//function and casting

function cpuload():void  //if no return value add void return type for best case pracice
{
  console.log('normal')
}

//default parameter defined
function jointstring(str1:string = 'hello',str2:string = 'world'):string {
  return str1 +' '+ str2;
}

console.log(jointstring('Montu','kharb'));

//Named Parameters
//typescript can't provide directly name parameter types but we can achive similar this type

function comp({name,estYear,marketShare = '10%'}:{name:string,estYear:number,marketShare?:string}):void{
  console.log(`Name: ${name}, estYear: ${estYear}, marketShare: ${marketShare}`);
}

comp({estYear:1980,name:'Maruti'});

//rest parameter like a array parameter

function sum(...arr:number[]):number
{
  let sum = 0; 
  for(let i of arr)
  {
    sum += i
  }
  return sum;
}
console.log("sum of number:", sum(1,2,3,4,5))

class Sample{
    name:null|string = null;
    age:null|number = null;
  constructor(nam:string,ag:number)
  {
    this.name = nam;
    this.age = ag;
  }
  fun():void{
    
    console.log('class fun',this.name,this.age);
  }
}

const Sobj = new Sample('Montu',22);
Sobj.fun();
abstract class abs{
  public abstract count():number;

}

class creen extends abs {
  private username:string;
  constructor(private name:string)
  { 
    super();
 this.username = name;
  }
  public count(): number {
    let arr:number[] = [10,12,30,40];
    let Tcount:number = 0;
    for(let i of arr)
    {
       Tcount += i;
    }
    return Tcount;
  }


  disp():string{
    console.log(`username = ${this.username}`);
    return this.name;
  }
}

const crobj = new creen('Montu');
console.log(crobj.disp());
console.log('total count - ',crobj.count());

//Typescript Generics examples
// 1. function Generics

function baseGen<G1, G2>(it1: G1, it2: G2): [G1, G2]{
    return [it1,it2];
}
console.log(baseGen<number,string>(200,'ok status'));

//class generics
class clasGen<T,T1>{
  constructor(str:T){
    console.log(str);
  }

  
  public disp(data:T1):T1{
    return data;
  }
}
const clsGenObj = new clasGen<string,number>("hello world");
clsGenObj.disp(56);  //already define data typed in class object creation

//Type script utility types
// 1.Partial = partial shabhi property ko optional bana deti hai use karte time

type bs = {
  name:string,
  age?:number
}
const bsdet:Partial<bs> = {}; //no error

const bsrequ:Required<bs> = {
  name: "lorem",
  age:  30  //types already define optional but if we use require no matther optional
}

const bsRecord:Record<string,number> = {
  "bstyp": 45,
  'dsik' : 102,
  // fun:'sdf' //error property only string and value numbers its work line {[key:string]:number}
}

//Omit = omit removes keys from an object type.
//pick = remove all but the specified keys from a object type 


console.log("working");

//type Alias
type userdata = { //object
 username:string,
 phonenumber:number,
 address:string|number,
 email?:string
}

type pet = {
  petname:string,
  age:number
}

type breed = {
  breedType:string,
  breedQuality:boolean
}

//type intersection using  & symbol

type completDetails = userdata & pet & breed & { petspeed?:number };

const user:userdata = {
   username:'vishal',
   phonenumber:45484321,
   address:'vpo unknown',
   email:"vishal@gmail.com"
}

const perfectuser:completDetails = {
    username :'Ramu',
    phonenumber:365161,
    address:"vpo pari",
    email:'ramu@gmail.com',
    petname:"Rocky",
    age:2,
    petspeed:45,
    breedQuality:true,
    breedType:'Germen'
}

console.log(perfectuser)

