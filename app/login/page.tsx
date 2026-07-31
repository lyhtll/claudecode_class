import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { login, signup } from './actions'
import { BookOpen } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <BookOpen className="w-8 h-8 text-primary" aria-hidden="true" />
            <h1 className="font-serif font-bold text-2xl text-foreground">
              내 독서 노트
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            로그인 또는 회원가입
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
          <form action={login} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-email" className="text-sm font-medium text-foreground">
                이메일
              </label>
              <Input
                id="login-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                className="bg-background"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-password" className="text-sm font-medium text-foreground">
                비밀번호
              </label>
              <Input
                id="login-password"
                type="password"
                name="password"
                placeholder="••••••••"
                required
                className="bg-background"
              />
            </div>
            <Button type="submit" className="w-full">
              로그인
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">또는</span>
            </div>
          </div>

          <form action={signup} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="signup-email" className="text-sm font-medium text-foreground">
                이메일
              </label>
              <Input
                id="signup-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                className="bg-background"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="signup-password" className="text-sm font-medium text-foreground">
                비밀번호
              </label>
              <Input
                id="signup-password"
                type="password"
                name="password"
                placeholder="••••••••"
                required
                className="bg-background"
              />
            </div>
            <Button type="submit" variant="outline" className="w-full">
              회원가입
            </Button>
          </form>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-6">
          비밀번호를 잊으셨나요? 현재 지원하지 않습니다.
        </p>
      </div>
    </div>
  )
}
