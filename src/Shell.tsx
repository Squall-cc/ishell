import './style.css';
import {createSignal} from "solid-js";
export default () => {
  const [buffer, setBuffer] = createSignal(0);
  return <div>
    {buffer.toString()}
  </div>;
  
};
