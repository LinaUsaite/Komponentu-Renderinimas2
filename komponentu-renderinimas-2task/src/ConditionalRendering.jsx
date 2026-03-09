const user = {
    name: "Ann",
    isLogedIn: true,
};

function ConditionalRendering() {
    // if (user.isLogedIn) {
    //     return <h1>Welcome back</h1>
    // } else {
    //     return <h1>Please Log n</h1>
    // }
    return (
        <div>
            {user.isLogedIn ? <h1>Welcome back</h1> : <h1>Please Log In</h1>}
        </div>
    );
}

export default ConditionalRendering