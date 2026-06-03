import Avatar from "./Avatar.tsx";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context.ts";
import type {MouseEvent} from "react";

const Stats = () => {
    const {user, stats, changeFollowers, changeFollowing} = useContext(ShmitterContext);

    const followersRightClick = (e: MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        changeFollowers(-1);
    };

    const followingRightClick = (e: MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        changeFollowing(-1);
    }

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar />
                {user.name}
            </div>
            <div className={'stats'}>
                <div
                onClick={() => changeFollowers(1)}
                onContextMenu={followersRightClick}
                style={{cursor: 'pointer'}}>
                    Followers: {stats.followers}
                </div>
                <div onClick={() => changeFollowing(1)}
                onContextMenu={followingRightClick}
                style={{cursor: 'pointer'}}>
                    Following: {stats.following}
                </div>
            </div>
        </div>
    );
};

export default Stats;