type SuccessProps = {
  readonly hidden: boolean;
  readonly titleRef: (element: HTMLHeadingElement) => void;
};

export function Success(props: SuccessProps) {
  return (
    <div
      class="signup-success"
      hidden={props.hidden}
      role="status"
      aria-atomic="true"
    >
      <p class="signup-success-mark" aria-hidden="true">
        <svg
          class="signup-success-check"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 12.5L9.5 17L19 7.5"
            stroke="currentColor"
            stroke-width="3.2"
            stroke-linecap="square"
            stroke-linejoin="miter"
          />
        </svg>
      </p>
      <h3 class="signup-success-title" tabindex="-1" ref={props.titleRef}>
        Check your email to start your updates.
      </h3>
      <p class="signup-success-copy">
        Follow the confirmation link to verify your email. Your teams and
        schedule are saved.
      </p>
    </div>
  );
}
