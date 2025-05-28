# 기기 디렉토리 생성 및 이미지 복사 스크립트
#!/bin/bash
DOCS_DIR="/Users/sean2474/Desktop/project/pureen_front/docs/기기파일"
TARGET_DIR="/Users/sean2474/Desktop/project/pureen_front/public/images/programs"

# 각 기기 문서 폴더를 순회
for device_dir in "$DOCS_DIR"/*; do
  if [ -d "$device_dir" ]; then
    # 기기 이름 추출
    device_name=$(basename "$device_dir")
    # 영문 이름으로 변환 (예: 레블라이트-si)
    device_slug=$(echo "$device_name" | tr ' ' '-' | tr '[:upper:]' '[:lower:]')
    
    # 대상 디렉토리 생성
    mkdir -p "$TARGET_DIR/$device_slug"
    
    # 이미지 파일 복사
    find "$device_dir" -type f \( -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" \) -exec cp {} "$TARGET_DIR/$device_slug/" \;
    
    echo "복사 완료: $device_name -> $device_slug"
  fi
done
