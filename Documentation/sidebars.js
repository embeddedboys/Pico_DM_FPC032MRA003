function doc(id, label) {
  return {type: 'doc', id, label, key: id};
}

function category(key, label, items) {
  return {type: 'category', key, label, items};
}

module.exports = {
  fpc: [
    doc('index', '主页'),
    category('get-started', '快速上手', [
      doc('get-started/example', '版型介绍'),
      doc('get-started/preparations', '准备事项'),
      doc('get-started/core-board', '核心板的选择（必读）'),
      doc('get-started/firmware', '固件烧录'),
      doc('get-started/uart-debug', '串口调试'),
    ]),
    category('env-setup', '环境搭建', [
      doc('env-setup/example', '说明'),
      doc('env-setup/requirements', '安装依赖'),
      doc('env-setup/project', '选择工程'),
      doc('env-setup/build', '编译及配置'),
    ]),
    category('develop', 'LVGL开发', [
      doc('develop/note', '说明'),
      doc('develop/c', 'C'),
      doc('develop/micropython', 'MicroPython'),
    ]),
    category('porting', '移植', [
      doc('porting/note', '说明'),
      doc('porting/pico', 'Raspberry Pi Pico'),
      doc('porting/linux', 'Linux'),
      doc('porting/esp32', 'ESP32'),
    ]),
    category('hardware', '开源资料汇总', [
      doc('hardware/schematic', '原理图'),
      doc('hardware/pcb', 'PCB'),
      doc('hardware/bom', 'BOM'),
      doc('hardware/datasheets', '芯片手册'),
      doc('hardware/reference', '参考资料'),
      doc('hardware/rp2040', 'RP2040相关'),
    ]),
    doc('FAQ', '常见问题'),
    category('about', '关于', [
      doc('credits', '开发人员名单'),
      doc('license', '许可证'),
      doc('releasenote', '更新说明'),
    ]),
    doc('thanks', '致谢'),
  ],
};
