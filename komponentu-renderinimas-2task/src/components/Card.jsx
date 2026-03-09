const Card = ({children, user}) => {
      
  return (
    <>
    <div>Card component</div>
   {user.isLogedIn && <div>{children}</div>}
    </>
  );
};

export default Card;