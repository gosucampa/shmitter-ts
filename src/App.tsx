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

  return (
      <div className={'app'}>
        <ShmitterContext value={{
          user, stats, changeAvatar
        }}>
          <Navigation/>
          <Body/>
        </ShmitterContext>
      </div>
  )
}

export default App
