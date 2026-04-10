function EmployeesDetails(){
    return(
        <>
        <div className="EmpDetails">
            <table border={2}>
            <tr>
                <th>Id</th>
                <th>Age</th>
                <th>Name</th>
                <th>Email</th>
            </tr>
        </table>
        <br/><br/>
        <button>Add Employees</button>
        </div>
        </>
    )
}

export default EmployeesDetails;