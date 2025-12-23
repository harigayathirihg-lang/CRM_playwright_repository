import data from '../projecttestdata/logincredentials.json'

class homepage{
    constructor(page){
        this.administratorlink=page.getByRole('link',{name:'Administrator '})
        this.attendancelink=page.getByRole('link',{name:' Attendance'})
        this.payrolllink=page.getByRole('link',{name:' Payroll List'})
        this.employeelink=page.getByRole('link',{name:' Employee List'})
        this.departmentlink=page.getByRole('link',{name:' Depatment List'})
        this.positionlink=page.getByRole('link',{name:' Position List'})
        this.allowancelink=page.getByRole('link',{name:' Allowance List'})
        this.deductionlink=page.getByRole('link',{name:' Deduction List'})
        this.userslink=page.getByRole('link',{name:' Users'})
    }

    clickadmin(){
        return this.administratorlink.click()
    }

    clickattendance(){
        return this.attendancelink.click()
    }

    clickpayroll(){
        return this.payrolllink.click()
    }

    clickemployee(){
        return this.employeelink.click()
    }
    clickdepartment(){
        return this.departmentlink.click()
    }
    
    clickposition(){
        return this.positionlink.click()
    }

    clickallowace(){
        return this.allowancelink.click()
    }

    clickusers(){
        return this.userslink.click()
    }

    clickdeduction(){
        return this.deductionlink.click()
    }



}

export default homepage