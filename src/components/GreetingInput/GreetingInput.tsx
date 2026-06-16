/********************************************************************
 *  Copyright 2025 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  Adobe permits you to use, modify, and distribute this 
 * file in accordance with the terms of the Adobe license agreement 
 * accompanying it. 
 *******************************************************************/
  
import { FunctionComponent } from 'preact';
import { HTMLAttributes } from 'preact/compat';
import { classes } from '@adobe-commerce/elsie/lib';
import '@/greeting/components/GreetingInput/GreetingInput.css';

export interface GreetingInputProps extends HTMLAttributes<HTMLDivElement> {}

export const GreetingInput: FunctionComponent<GreetingInputProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div {...props} className={classes(['greeting-greeting-input', className])}>
      {children}
    </div>
  );
};
