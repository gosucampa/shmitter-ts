import {useContext} from "react";
import {ShmitterContext} from "../utils/context.ts";

interface AvatarProps {
    size?: 'small';
}

const Avatar = ({size}: AvatarProps) => {
    const {user, changeAvatar} = useContext(ShmitterContext);

    return (
        <img
            onClick={() => {
                const url = prompt('Enter avatar url');
                changeAvatar(url);
            }}
            className={`user-avatar ${size ?? ''}`}
            src={user.avatar}
            alt={user.name}
            style={{cursor: 'pointer'}}
        />
    )
}

export default Avatar;