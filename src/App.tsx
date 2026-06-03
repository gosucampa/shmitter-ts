import { useState } from 'react'
import './App.css'
import {ShmitterContext} from "./utils/context.ts";
import Body from "./components/Body.tsx";
import Navigation from "./components/Navigation.tsx";
import type {Stats, User} from "./utils/types";


function App() {
  const [user, setUser] = useState<User>( {
    avatar: 'https://gravatar.com/avatar/000?d=monsterid',
    name: 'Monster'
  })

  const [stats, setStats] = useState<Stats>({
    followers: 0,
    following: 0
  })

  const changeAvatar = (url: string | null) => {
    setUser(prevState => ({...prevState, avatar: url || prevState.avatar}));
  }

  const changeName = (name: string | null) => {
      setUser(prevState => ({...prevState, name: name || prevState.name}))
  }

  const changeFollowers = (follValue: number)=> {
      setStats(prevState => ({...prevState,
      followers: Math.max(0,prevState.followers + follValue)}))
  }

    const changeFollowing = (follValue: number)=> {
        setStats(prevState => ({
            ...prevState,
            following: Math.max(0, prevState.following + follValue)
        }))
    }
  return (
      <div className={'app'}>
        <ShmitterContext value={{
          user, stats, changeAvatar, changeName, changeFollowers, changeFollowing
        }}>
          <Navigation/>
          <Body/>
        </ShmitterContext>
      </div>
  )
}

export default App;