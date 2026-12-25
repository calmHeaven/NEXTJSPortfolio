import React from 'react';
import { ButtonBack, ButtonFront } from './index';

const Button = ({ href, target, rel, alt, form, disabled, onClick, ariaLabel, children }) => {
  if (href) {
    return (
      <ButtonBack alt={alt} form={form} disabled={disabled}>
        <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          {children}
        </span>
        <ButtonFront
          as="a"
          href={href}
          target={target}
          rel={rel}
          alt={alt}
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {children}
        </ButtonFront>
      </ButtonBack>
    );
  }

  return (
    <ButtonBack alt={alt} form={form} disabled={disabled}>
      <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
        {children}
      </span>
      <ButtonFront
        type="button"
        alt={alt}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        {children}
      </ButtonFront>
    </ButtonBack>
  );
};

export default Button;
