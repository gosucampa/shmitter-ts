import {useContext} from "react";
import {ShmitterContext} from "../utils/context.ts";
import type {MouseEvent} from "react";

interface AvatarProps {
    size?: 'small';
}

const Avatar = ({size}: AvatarProps) => {
    const {user, changeAvatar, changeName} = useContext(ShmitterContext);

    const hRightClick = (e: MouseEvent<HTMLImageElement>) => {
        e.preventDefault();
        const name = prompt('Enter new name', user.name);
        if (name && name.trim() !== "") {
            changeName(name.trim());
        }

    }

    return (
        <img
            onClick={() => {
                const url = prompt('Enter avatar url');
                changeAvatar(url);
            }}
            onContextMenu={hRightClick}
            className={`user-avatar ${size ?? ''}`}
            src={user.avatar}
            alt={user.name}
            style={{cursor: 'pointer'}}
        />
    )
}

export default Avatar;