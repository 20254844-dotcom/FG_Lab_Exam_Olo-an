type MemberProps = {
    name: string;
    course: string;
    status: string;
    email: string;
    phone: string;
    }
        
    function Member({name, course, status, email, phone}: MemberProps) {
    return (
        <>
            <table>
                <tr>
                    <td>Name: </td>
                    <td>{name}</td>
                </tr>
                <tr>
                    <td>Course:  </td>
                    <td>{course} </td>
                </tr>
                <tr>
                    <td>Status:  </td>
                    <td>{status} </td>
                </tr>
                <tr>
                    <td>Email: </td>
                    <td>{email}</td>
                </tr>
                <tr>
                    <td>Phone: </td>
                    <td>{phone}</td>
                </tr>
                <tr>
                    <td>Activites: </td>
                    <td>
                        Orientation<br></br>
                        Workshop<br></br>
                        Club Meeting<br></br>

                    </td>
                </tr>
            </table>
        </>
    )
    

}

export default Member