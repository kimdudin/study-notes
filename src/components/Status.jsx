import Button from './Button'
export const Loading = ({ message = '불러오는 중이에요' }) => <p className="state">{message}</p>
export const ErrorState = ({ message, onRetry }) => (
  <div className="state error" role="alert">
    <p>{message}</p>
    {onRetry && <Button onClick={onRetry}>다시 시도</Button>}
  </div>
)
export const EmptyState = ({ message, children }) => (
  <div className="state"><p>{message}</p>{children}</div>
)
