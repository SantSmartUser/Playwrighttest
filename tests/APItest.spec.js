const {test , expect } = require ('@playwright/test') ;

test("Get Users", async ({request}) => {

  const response  = await request.get('https://reqres.in/api/users?page2');
  console.log(response.json()); 
  expect(response.status()).toBe(200); // validating the status code 

})


test('Create user', async ({request})=>{

const response = await request.post("https://reqres.in/api/users",
{

    data :{"name": "kumar", "job": "tariner"},
    Headers: {"Accept ": "Application/json"}

})

console.log(response.json());
expect(response.status()).toBe(201);

var res = await response.json();
userid = res.id ;
})

test.only('update user', async ({request})=>{

const response = await request.post("https://reqres.in/api/users",
{

    data :{"name": "kumar", "job": "tariner"},
    Headers: {"Accept ": "Application/json"}

})

console.log(response.json());
expect(response.status()).toBe(201);

var res = await response.json();
userid = res.id ;
})