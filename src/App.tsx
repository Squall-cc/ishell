import type { Component } from 'solid-js';
import Shell from './Shell';
import InputBar from './InputBar';
import './style.css'
const App: Component = () => {
  return (
    <>
        <Shell />
        <InputBar/>
    </>
  );
};

export default App;
