const UserCard = ({user}) => {
    const {firstName,lastName,age,gender,skills} = user;
  return (
    <div className="card bg-base-300 w-96 shadow-sm ">
      <figure >
        <img className="h-100 "
        src={user.photoUrl || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
          alt="user.firstName"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title" >{firstName+" "+ lastName}</h2>
        <h3>{age + "," + gender}</h3>
        <p>
          {skills}
        </p>
        <div className="card-actions justify-end">
            <button className="btn btn-primary">Ignore</button>
          <button className="btn btn-secondary">Interested</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
