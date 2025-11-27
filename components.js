AFRAME.registerComponent('drag-rotate', {
  schema: {
    enabled: { default: true }
  },
  init: function () {
    this.isDragging = false;
    this.lastMouseX = 0;
    this.rotationSpeed = 0.01;
    this.el.addEventListener('mousedown', this.onMouseDown.bind(this));
    this.el.addEventListener('touchstart', this.onTouchStart.bind(this));
    document.addEventListener('mousemove', this.onMouseMove.bind(this));
    document.addEventListener('touchmove', this.onTouchMove.bind(this));
    document.addEventListener('mouseup', this.onMouseUp.bind(this));
    document.addEventListener('touchend', this.onTouchEnd.bind(this));
  },
  onMouseDown: function (event) {
    if (!this.data.enabled) return;
    this.isDragging = true;
    this.lastMouseX = event.clientX;
    console.log('Drag started on', this.el.id || this.el.tagName);
    event.preventDefault();
  },
  onTouchStart: function (event) {
    if (!this.data.enabled) return;
    this.isDragging = true;
    this.lastMouseX = event.touches[0].clientX;
    event.preventDefault();
  },
  onMouseMove: function (event) {
    if (!this.isDragging) return;
    const deltaX = event.clientX - this.lastMouseX;
    this.el.object3D.rotation.y += deltaX * this.rotationSpeed;
    this.lastMouseX = event.clientX;
  },
  onTouchMove: function (event) {
    if (!this.isDragging) return;
    const deltaX = event.touches[0].clientX - this.lastMouseX;
    this.el.object3D.rotation.y += deltaX * this.rotationSpeed;
    this.lastMouseX = event.touches[0].clientX;
  },
  onMouseUp: function () {
    this.isDragging = false;
  },
  onTouchEnd: function () {
    this.isDragging = false;
  }
});

AFRAME.registerComponent('focus', {
  schema: {
    enabled: { default: true },
    scale: { default: 1.2 },
    duration: { default: 500 }
  },
  init: function () {
    this.isFocused = false;
    this.isAnimating = false;
    this.el.addEventListener('click', this.onClick.bind(this));
  },
  onClick: function () {
    if (!this.data.enabled || this.isAnimating) return;
    this.isAnimating = true;
    const targetScale = this.isFocused ? 1 : this.data.scale;
    this.el.setAttribute('animation', {
      property: 'scale',
      to: `${targetScale} ${targetScale} ${targetScale}`,
      dur: this.data.duration,
      easing: 'easeInOutQuad'
    });
    setTimeout(() => {
      this.isFocused = !this.isFocused;
      this.isAnimating = false;
    }, this.data.duration);
  }
});
