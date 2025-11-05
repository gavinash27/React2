const UsersList = (props) => {
    const {users} = props;
    return (
        <div>
            <table border={1} cellSpacing={0} align="center">
                <thead>
                    <tr>
                         <th>Username</th>
                        <th>Password</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user, index) => (
                            <tr key={index}>
                                <td>{user.username}</td>
                                <td>{user.password}</td>
                            </tr>
                        ))
                    }
                </tbody>    
            </table>
        </div>
    )
}  
export default UsersList
