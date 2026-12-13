import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { login } from "../api/auth/login";
import { useAuthStore } from "../stores/auth-store";

export function useLoginMutation() {
  const queryClient = useQueryClient(); // 캐시 관리자 꺼내기 (2.1)
  const navigate = useNavigate();       // 페이지 이동 함수 꺼내기
  const setAccessToken = useAuthStore((state) => state.setAccessToken); // 토큰 저장 함수 꺼내기

  return useMutation({
    mutationFn: login, // 보낼 요청: POST /auth/login (2.2-③에서 만든 함수)
    onSuccess: (response) => {
      // ① 이전 회원의 캐시를 제거 (내 정보, 즐겨찾기, 평점) → 다른 회원이 로그인해도 이전 데이터가 보이지 않음
      queryClient.removeQueries({ queryKey: ["members"] });
      queryClient.removeQueries({ queryKey: ["favorites"] });
      queryClient.removeQueries({ queryKey: ["ratings"] });
      setAccessToken(response.result.accessToken); // ② 서버가 준 토큰을 보관함에 저장 → 헤더가 내 정보를 새로 조회
      alert("로그인에 성공했어요.");
      navigate({ to: "/" });                                          // ③ 홈으로 이동
    },
    onError: () => {
      alert("로그인에 실패했어요. 다시 시도해 주세요.");
    },
  });
}