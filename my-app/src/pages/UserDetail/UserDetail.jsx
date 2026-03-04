import React from "react";
import { useParams } from "react-router-dom";
import users from "../../data/users";

const UserDetail = () => {
    const { id } = useParams();
    const user = users.find((x) => x.id == id);

    return (
        <div>
            <h2>{user.name}</h2>
            <p>{user.age}</p>
        </div>
    );
};

export default UserDetail;
