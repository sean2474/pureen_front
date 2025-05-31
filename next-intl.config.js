// next-intl.config.js
/**
 * next-intl v3 이상에서는 `namespaces` 옵션으로
 * “추가 번역 폴더(네임스페이스)”를 지정할 수 있습니다.
 */
module.exports = {
  // 메시지 파일을 찾는 기본 디렉터리
  localePath: "./messages",
  
  // 등록할 네임스페이스를 배열로 나열
  // 기본 네임스페이스: messages/{locale}.json
  // metadata 네임스페이스: messages/metadata/{locale}.json
  namespaces: ["", "metadata"], 
  /**
   * • 첫 번째 요소 ""(빈 문자열)는 “루트 네임스페이스”를 의미하여
   *   messages/{locale}.json 파일을 읽어 옵니다.
   * • 두 번째 요소 "metadata"는 “metadata 네임스페이스”를 의미하여
   *   messages/metadata/{locale}.json 파일을 읽어 옵니다.
   */
};
