import {test} from "@playwright/test"
import data from '../../testdata/relatime.json'

//entering both valid and invalid set of datas

// test('automation',async({page})=>{
//     for(let d of data.valid){
//     let url=d.url
//     let username=d.Username
//     let password=d.password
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
//     for(let d of data.invalid){
//     let url=d.url
//     let username=d.Username
//     let password=d.password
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

// test('file',async({page})=>{
//       for(let key in data){
//         for(let d of data[key]){
//     await page.goto(d.url)
//     await page.getByRole('textbox',{name:'username'}).fill(d.Username)
//     await page.getByRole('textbox',{name:'password'}).fill(d.password)
//     await page.getByRole('button',{name:'Submit'}).click()
//     let title=await page.title()
//     // console.log(title);
//     if(title=='Logged In Successfully | Practice Test Automation'){
//         console.log('valid credentials');
//     }
//     else{
//         console.log('enter valid credentials');
//     }} 
//         }
//       })



