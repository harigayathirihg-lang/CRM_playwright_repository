import {test} from "@playwright/test"
import fs from 'fs'

let datafile=fs.readFileSync('C:/Users/gopin/OneDrive/Desktop/Playwright/testdata/relatime.json')
let data=JSON.parse(datafile)


test.describe('testdata',async()=>{
    let url=data.url
    let u=data.Username
    let p=data.password

    test('',async({page})=>{
    await page.goto(url)
    await page.getByRole('textbox',{name:'username'}).fill(u)
    await page.getByRole('textbox',{name:'password'}).fill(p)
    await page.getByRole('button',{name:'Submit'}).click()
    let title=await page.title()
    // console.log(title);
    if(title=='Logged In Successfully | Practice Test Automation'){
        console.log('valid credentials');
    }
    else{
        console.log('enter valid credentials');
    }})

    test(' ',async({page})=>{
    await page.goto(url)
    await page.getByRole('textbox',{name:'username'}).fill(u)
    await page.getByRole('textbox',{name:'password'}).fill(p)
    await page.getByRole('button',{name:'Submit'}).click()
    let title=await page.title()
    // console.log(title);
    if(title=='Logged In Successfully | Practice Test Automation'){
        console.log('valid credentials');
    }
    else{
        console.log('enter valid credentials');
    }})


    test('  ',async({page})=>{
    await page.goto(url)
    await page.getByRole('textbox',{name:'username'}).fill(u)
    await page.getByRole('textbox',{name:'password'}).fill(p)
    await page.getByRole('button',{name:'Submit'}).click()
    let title=await page.title()
    // console.log(title);
    if(title=='Logged In Successfully | Practice Test Automation'){
        console.log('valid credentials');
    }
    else{
        console.log('enter valid credentials');
    }})



})

// test('json_singledata',async({page})=>{
//     console.log(data.greet);
// })

// let file=fs.readFileSync('C:/Users/gopin/OneDrive/Desktop/Playwright/testdata/multipledata.json')
// let add=JSON.parse(file)
// test('json_multipledata',async({page})=>{
//      add.forEach(d => {
//         console.log(d.greet);
//      });
// })


// let file2=fs.readFileSync('C:/Users/gopin/OneDrive/Desktop/Playwright/testdata/relatime.json')
// let id=JSON.parse(file2)
// test('real-time xample',async({page})=>{
//     await page.goto(id.url)
//     await page.getByRole('textbox',{name:'username'}).fill(id.Username)
//     await page.getByRole('textbox',{name:'password'}).fill(id.password)
//     await page.getByRole('button',{name:'Submit'}).click()
//     let title=await page.title()
//     console.log(title);
//     if(title=='Logged In Successfully | Practice Test Automation'){
//         console.log('valid credentials');
//     }
//     else{
//         console.log('enter valid credentials');
//     }
// })

// //iterating throught array and object
// test.only('invalid_valid',async({page})=>{
//     // id.forEach(d => {
//     //     let url=id.url
//     //     let username=id.Username
//     //     let password=id.password
//     //     await page.goto()
//     // });
//     for(let data of id){
//         let url=data.url
//         let username=data.Username
//         let password=data.password
//     await page.goto(url)
//     await page.getByRole('textbox',{name:'username'}).fill(username)
//     await page.getByRole('textbox',{name:'password'}).fill(password)
//     await page.getByRole('button',{name:'Submit'}).click()
//     let title=await page.title()
//     // console.log(title);
//     if(title=='Logged In Successfully | Practice Test Automation'){
//         console.log('valid credentials');
//     }
//     else{
//         console.log('enter valid credentials');
//     }}
// })




