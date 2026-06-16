// src/containers/Greeting/Greeting.tsx
import { FunctionComponent } from 'preact';
import { useState } from 'preact/hooks';

export interface GreetingProps {
  placeholder?: string;
  defaultMessage?: string;
}

const Greeting: FunctionComponent<GreetingProps> = ({
  placeholder = 'Enter your name',
  defaultMessage = 'Hello Shopper 👋',
}) => {
  const [name, setName] = useState('');

  return (
    <div class="greeting__wrapper">
      <input
        type="text"
        class="greeting__input"
        placeholder={placeholder}
        onInput={(e) => setName((e.target as HTMLInputElement).value.trim())}
      />
      <h2 class="greeting__message">
        {name ? `Hello ${name} 👋` : defaultMessage}
      </h2>
    </div>
  );
};

export default Greeting;