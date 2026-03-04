import React from 'react'
import { useNavigate } from 'react-router-dom'
import users from '../../data/users';

const Home = () => {
    const navigate = useNavigate();
    return (
        <div>
            {users.map((item) => {
                return (
                    <div>
                        <h2>{item.name}</h2>
                        <p>{item.surname}</p>
                        <span>{item.age}</span>
                        <button onClick={() => navigate(`/user/${item.id}`)}>
                            Etrafli
                        </button>
                    </div>
                );
            })};
        </div>
    );
};
export default Home
