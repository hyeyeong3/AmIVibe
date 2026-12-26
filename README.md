- 네비게이션 배경색 변경: 스크롤 위치가 60px를 초과하면 배경색 변경

항목	적용 내용
사용 기능	Intersection Observer
threshold	0.2
애니메이션	아래에서 위로 이동하며 페이드 인
실행 방식	요소가 화면에 진입하면 is-visible 클래스 추가


### 이벤트 처리 방식 및 중복 등록 방지

![addEventListener를 사용한 테마 전환 이벤트 등록 코드](docs/images/addEventListenerReason.webp)

**1. 이벤트 등록 방식**

다크 모드 전환 버튼에 `addEventListener("click", ...)`를 사용하여 클릭 이벤트를 등록했다.

```javascript
themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-theme");
});
```

버튼 하나의 클릭 동작을 처리하므로 이벤트 위임 대신 버튼에 직접 이벤트를 등록하는 방식을 선택했다.

**2. 이벤트 위임을 사용하지 않은 이유**

이벤트 위임은 부모 요소에 이벤트를 등록하고 이벤트 전파(Event Bubbling)를 활용하여 자식 요소의 이벤트를 처리하는 방식이다.

현재 다크 모드 버튼은 독립적인 단일 버튼이므로 부모 요소를 통해 이벤트를 전달받을 필요가 없다. 따라서 직접 이벤트를 등록하는 방식이 코드의 구조와 목적에 적합하다.

**3. 이벤트 중복 등록 방지**

현재 이벤트 등록 코드는 페이지 초기화 과정에서 한 번 실행되도록 작성했다.

버튼 클릭 시마다 `addEventListener()`를 다시 실행하지 않고, 최초 등록한 이벤트 처리 함수 내부에서 테마 상태를 확인하고 변경하도록 구성했다.

이를 통해 클릭할 때마다 동일한 이벤트 처리 함수가 반복해서 등록되는 상황을 방지했다.