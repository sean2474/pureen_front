"use client"

import { useState, useEffect, useRef } from "react"

// TODO: apply i18n
export default function EmailVerification() {
  const [verificationCode, setVerificationCode] = useState(["", "", "", "", "", ""])
  const inputRefs = useRef<(HTMLInputElement | null)[]>([null, null, null, null, null, null])
  const [timeLeft, setTimeLeft] = useState(180) // 3분
  const [isResending, setIsResending] = useState(false)

  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const formatTime = (seconds: number) => {
    if (seconds <= 0) return "00:00"
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleResendCode = () => {
    setIsResending(true)
    // API 호출 대신 1초 후 타이머 리셋 처리
    setTimeout(() => {
      setTimeLeft(180) // 타이머 3분으로 재설정
      setIsResending(false)
    }, 1000)
  }

  const handleVerify = () => {
    const code = verificationCode.join("")
    console.log("Verifying code:", code)
    // 인증 로직 추가
  }

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-lg shadow-sm">
        {/* Card Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold">이메일 인증</h2>
          <p className="text-sm text-gray-600">이메일로 전송된 인증번호를 입력해주세요</p>
        </div>
        {/* Card Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              {verificationCode.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const newCode = [...verificationCode]
                    newCode[index] = e.target.value
                    setVerificationCode(newCode)
                    // 다음 인풋으로 포커스 이동
                    if (e.target.value && index < 5) {
                      inputRefs.current[index + 1]?.focus()
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !digit && index > 0) {
                      inputRefs.current[index - 1]?.focus()
                    }
                  }}
                  onPaste={(e) => {
                    e.preventDefault()
                    const pastedData = e.clipboardData.getData("text")
                    if (!/^\d+$/.test(pastedData)) return
                    const digits = pastedData.slice(0, 6).split("")
                    const newCode = [...verificationCode]
                    digits.forEach((d, idx) => {
                      if (idx < 6) newCode[idx] = d
                    })
                    setVerificationCode(newCode)
                    const nextEmptyIndex = newCode.findIndex((d) => !d)
                    if (nextEmptyIndex !== -1) {
                      inputRefs.current[nextEmptyIndex]?.focus()
                    } else {
                      inputRefs.current[5]?.focus()
                    }
                  }}
                  className="w-12 h-12 border border-gray-300 rounded text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ))}
            </div>
            <div className="text-sm font-medium w-16 text-center">
              {timeLeft > 0 ? (
                <span className={timeLeft < 30 ? "text-red-500" : "text-gray-500"}>
                  {formatTime(timeLeft)}
                </span>
              ) : (
                <span className="text-red-500">만료됨</span>
              )}
            </div>
          </div>
          {/* Card Footer */}
          <div className="flex justify-between">
            <button
              onClick={handleResendCode}
              disabled={isResending || timeLeft > 150}
              className="border border-gray-300 rounded px-4 py-2 text-sm hover:bg-gray-100 disabled:opacity-50"
            >
              {isResending ? "전송 중..." : "재전송"}
            </button>
            <button
              onClick={handleVerify}
              disabled={verificationCode.join("").length < 6 || timeLeft <= 0}
              className="bg-blue-500 text-white rounded px-4 py-2 text-sm hover:bg-blue-600 disabled:opacity-50"
            >
              인증하기
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
