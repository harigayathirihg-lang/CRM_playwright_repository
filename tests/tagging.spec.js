import {test} from "@playwright/test"

test("TC01" ,{tag:["@smoke","@regression"]},async({page})=>{
    console.log("hi")
})