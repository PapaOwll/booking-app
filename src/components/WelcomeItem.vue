<template>
  <div class="item">
    <i>
      <slot name="icon"></slot>
    </i>
    <div class="details">
      <h3>
        <slot name="heading"></slot>
      </h3>
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.item {
  margin-top: 32px;
  display: flex;
  position: relative;
}

.details {
  flex: 1;
  margin-left: 24px;
}

i {
  display: flex;
  place-items: center;
  place-content: center;
  width: 32px;
  height: 32px;
  color: $dark;
}

h3 {
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 12px;
  color: $dark;
}

@media (min-width: 1024px) {
  .item {
    margin-top: 0;
    padding: 12px 0 24px calc(28px / 2);
  }

  i {
    top: calc(50% - 25px);
    left: -26px;
    position: absolute;
    border: 1px solid $grey-4;
    background-color: $grey-1;
    border-radius: 8px;
    width: 50px;
    height: 50px;
  }

  .item:before {
    content: ' ';
    border-left: 1px solid $grey-4;
    position: absolute;
    left: 0;
    bottom: calc(50% + 25px);
    height: calc(50% - 25px);
  }

  .item:after {
    content: ' ';
    border-left: 1px solid $grey-4;
    position: absolute;
    left: 0;
    top: calc(50% + 25px);
    height: calc(50% - 25px);
  }

  .item:first-of-type:before {
    display: none;
  }

  .item:last-of-type:after {
    display: none;
  }
}
</style>
