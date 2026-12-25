(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require3() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/opentype.js/dist/opentype.js
  var require_opentype = __commonJS({
    "node_modules/opentype.js/dist/opentype.js"(exports, module) {
      var opentype2 = (() => {
        var __defProp2 = Object.defineProperty;
        var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
        var __getOwnPropNames2 = Object.getOwnPropertyNames;
        var __hasOwnProp2 = Object.prototype.hasOwnProperty;
        var __export = (target, all) => {
          for (var name in all)
            __defProp2(target, name, { get: all[name], enumerable: true });
        };
        var __copyProps2 = (to, from, except, desc) => {
          if (from && typeof from === "object" || typeof from === "function") {
            for (let key of __getOwnPropNames2(from))
              if (!__hasOwnProp2.call(to, key) && key !== except)
                __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
          }
          return to;
        };
        var __toCommonJS = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
        var opentype_exports = {};
        __export(opentype_exports, {
          BoundingBox: () => bbox_default,
          Font: () => font_default,
          Glyph: () => glyph_default,
          Path: () => path_default,
          _parse: () => parse_default,
          load: () => load,
          loadSync: () => loadSync,
          parse: () => parseBuffer
        });
        var TINF_OK = 0;
        var TINF_DATA_ERROR = -3;
        function Tree() {
          this.table = new Uint16Array(16);
          this.trans = new Uint16Array(288);
        }
        function Data(source, dest) {
          this.source = source;
          this.sourceIndex = 0;
          this.tag = 0;
          this.bitcount = 0;
          this.dest = dest;
          this.destLen = 0;
          this.ltree = new Tree();
          this.dtree = new Tree();
        }
        var sltree = new Tree();
        var sdtree = new Tree();
        var length_bits = new Uint8Array(30);
        var length_base = new Uint16Array(30);
        var dist_bits = new Uint8Array(30);
        var dist_base = new Uint16Array(30);
        var clcidx = new Uint8Array([
          16,
          17,
          18,
          0,
          8,
          7,
          9,
          6,
          10,
          5,
          11,
          4,
          12,
          3,
          13,
          2,
          14,
          1,
          15
        ]);
        var code_tree = new Tree();
        var lengths = new Uint8Array(288 + 32);
        function tinf_build_bits_base(bits, base, delta, first) {
          var i, sum;
          for (i = 0; i < delta; ++i) bits[i] = 0;
          for (i = 0; i < 30 - delta; ++i) bits[i + delta] = i / delta | 0;
          for (sum = first, i = 0; i < 30; ++i) {
            base[i] = sum;
            sum += 1 << bits[i];
          }
        }
        function tinf_build_fixed_trees(lt, dt) {
          var i;
          for (i = 0; i < 7; ++i) lt.table[i] = 0;
          lt.table[7] = 24;
          lt.table[8] = 152;
          lt.table[9] = 112;
          for (i = 0; i < 24; ++i) lt.trans[i] = 256 + i;
          for (i = 0; i < 144; ++i) lt.trans[24 + i] = i;
          for (i = 0; i < 8; ++i) lt.trans[24 + 144 + i] = 280 + i;
          for (i = 0; i < 112; ++i) lt.trans[24 + 144 + 8 + i] = 144 + i;
          for (i = 0; i < 5; ++i) dt.table[i] = 0;
          dt.table[5] = 32;
          for (i = 0; i < 32; ++i) dt.trans[i] = i;
        }
        var offs = new Uint16Array(16);
        function tinf_build_tree(t, lengths2, off, num) {
          var i, sum;
          for (i = 0; i < 16; ++i) t.table[i] = 0;
          for (i = 0; i < num; ++i) t.table[lengths2[off + i]]++;
          t.table[0] = 0;
          for (sum = 0, i = 0; i < 16; ++i) {
            offs[i] = sum;
            sum += t.table[i];
          }
          for (i = 0; i < num; ++i) {
            if (lengths2[off + i]) t.trans[offs[lengths2[off + i]]++] = i;
          }
        }
        function tinf_getbit(d) {
          if (!d.bitcount--) {
            d.tag = d.source[d.sourceIndex++];
            d.bitcount = 7;
          }
          var bit = d.tag & 1;
          d.tag >>>= 1;
          return bit;
        }
        function tinf_read_bits(d, num, base) {
          if (!num)
            return base;
          while (d.bitcount < 24) {
            d.tag |= d.source[d.sourceIndex++] << d.bitcount;
            d.bitcount += 8;
          }
          var val = d.tag & 65535 >>> 16 - num;
          d.tag >>>= num;
          d.bitcount -= num;
          return val + base;
        }
        function tinf_decode_symbol(d, t) {
          while (d.bitcount < 24) {
            d.tag |= d.source[d.sourceIndex++] << d.bitcount;
            d.bitcount += 8;
          }
          var sum = 0, cur = 0, len = 0;
          var tag = d.tag;
          do {
            cur = 2 * cur + (tag & 1);
            tag >>>= 1;
            ++len;
            sum += t.table[len];
            cur -= t.table[len];
          } while (cur >= 0);
          d.tag = tag;
          d.bitcount -= len;
          return t.trans[sum + cur];
        }
        function tinf_decode_trees(d, lt, dt) {
          var hlit, hdist, hclen;
          var i, num, length;
          hlit = tinf_read_bits(d, 5, 257);
          hdist = tinf_read_bits(d, 5, 1);
          hclen = tinf_read_bits(d, 4, 4);
          for (i = 0; i < 19; ++i) lengths[i] = 0;
          for (i = 0; i < hclen; ++i) {
            var clen = tinf_read_bits(d, 3, 0);
            lengths[clcidx[i]] = clen;
          }
          tinf_build_tree(code_tree, lengths, 0, 19);
          for (num = 0; num < hlit + hdist; ) {
            var sym = tinf_decode_symbol(d, code_tree);
            switch (sym) {
              case 16:
                var prev = lengths[num - 1];
                for (length = tinf_read_bits(d, 2, 3); length; --length) {
                  lengths[num++] = prev;
                }
                break;
              case 17:
                for (length = tinf_read_bits(d, 3, 3); length; --length) {
                  lengths[num++] = 0;
                }
                break;
              case 18:
                for (length = tinf_read_bits(d, 7, 11); length; --length) {
                  lengths[num++] = 0;
                }
                break;
              default:
                lengths[num++] = sym;
                break;
            }
          }
          tinf_build_tree(lt, lengths, 0, hlit);
          tinf_build_tree(dt, lengths, hlit, hdist);
        }
        function tinf_inflate_block_data(d, lt, dt) {
          for (; ; ) {
            var sym = tinf_decode_symbol(d, lt);
            if (sym === 256) {
              return TINF_OK;
            }
            if (sym < 256) {
              d.dest[d.destLen++] = sym;
            } else {
              var length, dist, offs2;
              var i;
              sym -= 257;
              length = tinf_read_bits(d, length_bits[sym], length_base[sym]);
              dist = tinf_decode_symbol(d, dt);
              offs2 = d.destLen - tinf_read_bits(d, dist_bits[dist], dist_base[dist]);
              for (i = offs2; i < offs2 + length; ++i) {
                d.dest[d.destLen++] = d.dest[i];
              }
            }
          }
        }
        function tinf_inflate_uncompressed_block(d) {
          var length, invlength;
          var i;
          while (d.bitcount > 8) {
            d.sourceIndex--;
            d.bitcount -= 8;
          }
          length = d.source[d.sourceIndex + 1];
          length = 256 * length + d.source[d.sourceIndex];
          invlength = d.source[d.sourceIndex + 3];
          invlength = 256 * invlength + d.source[d.sourceIndex + 2];
          if (length !== (~invlength & 65535))
            return TINF_DATA_ERROR;
          d.sourceIndex += 4;
          for (i = length; i; --i)
            d.dest[d.destLen++] = d.source[d.sourceIndex++];
          d.bitcount = 0;
          return TINF_OK;
        }
        function tinf_uncompress(source, dest) {
          var d = new Data(source, dest);
          var bfinal, btype, res;
          do {
            bfinal = tinf_getbit(d);
            btype = tinf_read_bits(d, 2, 0);
            switch (btype) {
              case 0:
                res = tinf_inflate_uncompressed_block(d);
                break;
              case 1:
                res = tinf_inflate_block_data(d, sltree, sdtree);
                break;
              case 2:
                tinf_decode_trees(d, d.ltree, d.dtree);
                res = tinf_inflate_block_data(d, d.ltree, d.dtree);
                break;
              default:
                res = TINF_DATA_ERROR;
            }
            if (res !== TINF_OK)
              throw new Error("Data error");
          } while (!bfinal);
          if (d.destLen < d.dest.length) {
            if (typeof d.dest.slice === "function")
              return d.dest.slice(0, d.destLen);
            else
              return d.dest.subarray(0, d.destLen);
          }
          return d.dest;
        }
        tinf_build_fixed_trees(sltree, sdtree);
        tinf_build_bits_base(length_bits, length_base, 4, 3);
        tinf_build_bits_base(dist_bits, dist_base, 2, 1);
        length_bits[28] = 0;
        length_base[28] = 258;
        function derive(v0, v1, v2, v3, t) {
          return Math.pow(1 - t, 3) * v0 + 3 * Math.pow(1 - t, 2) * t * v1 + 3 * (1 - t) * Math.pow(t, 2) * v2 + Math.pow(t, 3) * v3;
        }
        function BoundingBox() {
          this.x1 = Number.NaN;
          this.y1 = Number.NaN;
          this.x2 = Number.NaN;
          this.y2 = Number.NaN;
        }
        BoundingBox.prototype.isEmpty = function() {
          return isNaN(this.x1) || isNaN(this.y1) || isNaN(this.x2) || isNaN(this.y2);
        };
        BoundingBox.prototype.addPoint = function(x, y) {
          if (typeof x === "number") {
            if (isNaN(this.x1) || isNaN(this.x2)) {
              this.x1 = x;
              this.x2 = x;
            }
            if (x < this.x1) {
              this.x1 = x;
            }
            if (x > this.x2) {
              this.x2 = x;
            }
          }
          if (typeof y === "number") {
            if (isNaN(this.y1) || isNaN(this.y2)) {
              this.y1 = y;
              this.y2 = y;
            }
            if (y < this.y1) {
              this.y1 = y;
            }
            if (y > this.y2) {
              this.y2 = y;
            }
          }
        };
        BoundingBox.prototype.addX = function(x) {
          this.addPoint(x, null);
        };
        BoundingBox.prototype.addY = function(y) {
          this.addPoint(null, y);
        };
        BoundingBox.prototype.addBezier = function(x0, y0, x1, y1, x2, y2, x, y) {
          const p0 = [x0, y0];
          const p1 = [x1, y1];
          const p2 = [x2, y2];
          const p3 = [x, y];
          this.addPoint(x0, y0);
          this.addPoint(x, y);
          for (let i = 0; i <= 1; i++) {
            const b = 6 * p0[i] - 12 * p1[i] + 6 * p2[i];
            const a = -3 * p0[i] + 9 * p1[i] - 9 * p2[i] + 3 * p3[i];
            const c = 3 * p1[i] - 3 * p0[i];
            if (a === 0) {
              if (b === 0) continue;
              const t = -c / b;
              if (0 < t && t < 1) {
                if (i === 0) this.addX(derive(p0[i], p1[i], p2[i], p3[i], t));
                if (i === 1) this.addY(derive(p0[i], p1[i], p2[i], p3[i], t));
              }
              continue;
            }
            const b2ac = Math.pow(b, 2) - 4 * c * a;
            if (b2ac < 0) continue;
            const t1 = (-b + Math.sqrt(b2ac)) / (2 * a);
            if (0 < t1 && t1 < 1) {
              if (i === 0) this.addX(derive(p0[i], p1[i], p2[i], p3[i], t1));
              if (i === 1) this.addY(derive(p0[i], p1[i], p2[i], p3[i], t1));
            }
            const t2 = (-b - Math.sqrt(b2ac)) / (2 * a);
            if (0 < t2 && t2 < 1) {
              if (i === 0) this.addX(derive(p0[i], p1[i], p2[i], p3[i], t2));
              if (i === 1) this.addY(derive(p0[i], p1[i], p2[i], p3[i], t2));
            }
          }
        };
        BoundingBox.prototype.addQuad = function(x0, y0, x1, y1, x, y) {
          const cp1x = x0 + 2 / 3 * (x1 - x0);
          const cp1y = y0 + 2 / 3 * (y1 - y0);
          const cp2x = cp1x + 1 / 3 * (x - x0);
          const cp2y = cp1y + 1 / 3 * (y - y0);
          this.addBezier(x0, y0, cp1x, cp1y, cp2x, cp2y, x, y);
        };
        var bbox_default = BoundingBox;
        function Path() {
          this.commands = [];
          this.fill = "black";
          this.stroke = null;
          this.strokeWidth = 1;
        }
        var decimalRoundingCache = {};
        function roundDecimal(float, places) {
          const integerPart = Math.floor(float);
          const decimalPart = float - integerPart;
          if (!decimalRoundingCache[places]) {
            decimalRoundingCache[places] = {};
          }
          if (decimalRoundingCache[places][decimalPart] !== void 0) {
            const roundedDecimalPart2 = decimalRoundingCache[places][decimalPart];
            return integerPart + roundedDecimalPart2;
          }
          const roundedDecimalPart = +(Math.round(decimalPart + "e+" + places) + "e-" + places);
          decimalRoundingCache[places][decimalPart] = roundedDecimalPart;
          return integerPart + roundedDecimalPart;
        }
        function optimizeCommands(commands) {
          let subpaths = [[]];
          let startX = 0, startY = 0;
          for (let i = 0; i < commands.length; i += 1) {
            const subpath = subpaths[subpaths.length - 1];
            const cmd = commands[i];
            const firstCommand = subpath[0];
            const secondCommand = subpath[1];
            const previousCommand = subpath[subpath.length - 1];
            const nextCommand = commands[i + 1];
            subpath.push(cmd);
            if (cmd.type === "M") {
              startX = cmd.x;
              startY = cmd.y;
            } else if (cmd.type === "L" && (!nextCommand || nextCommand.type === "Z")) {
              if (!(Math.abs(cmd.x - startX) > 1 || Math.abs(cmd.y - startY) > 1)) {
                subpath.pop();
              }
            } else if (cmd.type === "L" && previousCommand && previousCommand.x === cmd.x && previousCommand.y === cmd.y) {
              subpath.pop();
            } else if (cmd.type === "Z") {
              if (firstCommand && secondCommand && previousCommand && firstCommand.type === "M" && secondCommand.type === "L" && previousCommand.type === "L" && previousCommand.x === firstCommand.x && previousCommand.y === firstCommand.y) {
                subpath.shift();
                subpath[0].type = "M";
              }
              if (i + 1 < commands.length) {
                subpaths.push([]);
              }
            }
          }
          commands = [].concat.apply([], subpaths);
          return commands;
        }
        function createSVGParsingOptions(options) {
          const defaultOptions = {
            decimalPlaces: 2,
            optimize: true,
            flipY: true,
            flipYBase: void 0,
            scale: 1,
            x: 0,
            y: 0
          };
          const newOptions = Object.assign({}, defaultOptions, options);
          return newOptions;
        }
        function createSVGOutputOptions(options) {
          if (parseInt(options) === options) {
            options = { decimalPlaces: options, flipY: false };
          }
          const defaultOptions = {
            decimalPlaces: 2,
            optimize: true,
            flipY: true,
            flipYBase: void 0
          };
          const newOptions = Object.assign({}, defaultOptions, options);
          return newOptions;
        }
        Path.prototype.fromSVG = function(pathData, options = {}) {
          if (typeof SVGPathElement !== "undefined" && pathData instanceof SVGPathElement) {
            pathData = pathData.getAttribute("d");
          }
          options = createSVGParsingOptions(options);
          this.commands = [];
          const number = "0123456789";
          const supportedCommands = "MmLlQqCcZzHhVv";
          const unsupportedCommands = "SsTtAa";
          const sign = "-+";
          let command = {};
          let buffer = [""];
          let isUnexpected = false;
          function parseBuffer2(buffer2) {
            return buffer2.filter((b) => b.length).map((b) => {
              let float = parseFloat(b);
              if (options.decimalPlaces || options.decimalPlaces === 0) {
                float = roundDecimal(float, options.decimalPlaces);
              }
              return float;
            });
          }
          function makeRelative(buffer2) {
            if (!this.commands.length) {
              return buffer2;
            }
            const lastCommand = this.commands[this.commands.length - 1];
            for (let i = 0; i < buffer2.length; i++) {
              buffer2[i] += lastCommand[i & 1 ? "y" : "x"];
            }
            return buffer2;
          }
          function applyCommand() {
            if (command.type === void 0) {
              return;
            }
            const commandType = command.type.toUpperCase();
            const relative = commandType !== "Z" && command.type.toUpperCase() !== command.type;
            let parsedBuffer = parseBuffer2(buffer);
            buffer = [""];
            if (!parsedBuffer.length && commandType !== "Z") {
              return;
            }
            if (relative && commandType !== "H" && commandType !== "V") {
              parsedBuffer = makeRelative.apply(this, [parsedBuffer]);
            }
            const currentX = this.commands.length ? this.commands[this.commands.length - 1].x || 0 : 0;
            const currentY = this.commands.length ? this.commands[this.commands.length - 1].y || 0 : 0;
            switch (commandType) {
              case "M":
                this.moveTo(...parsedBuffer);
                break;
              case "L":
                this.lineTo(...parsedBuffer);
                break;
              case "V":
                for (let i = 0; i < parsedBuffer.length; i++) {
                  let offset = 0;
                  if (relative) {
                    offset = this.commands.length ? this.commands[this.commands.length - 1].y || 0 : 0;
                  }
                  this.lineTo(currentX, parsedBuffer[i] + offset);
                }
                break;
              case "H":
                for (let i = 0; i < parsedBuffer.length; i++) {
                  let offset = 0;
                  if (relative) {
                    offset = this.commands.length ? this.commands[this.commands.length - 1].x || 0 : 0;
                  }
                  this.lineTo(parsedBuffer[i] + offset, currentY);
                }
                break;
              case "C":
                this.bezierCurveTo(...parsedBuffer);
                break;
              case "Q":
                this.quadraticCurveTo(...parsedBuffer);
                break;
              case "Z":
                if (this.commands.length < 1 || this.commands[this.commands.length - 1].type !== "Z") {
                  this.close();
                }
                break;
            }
            if (this.commands.length) {
              for (const prop in this.commands[this.commands.length - 1]) {
                if (this.commands[this.commands.length - 1][prop] === void 0) {
                  this.commands[this.commands.length - 1][prop] = 0;
                }
              }
            }
          }
          for (let i = 0; i < pathData.length; i++) {
            const token = pathData.charAt(i);
            const lastBuffer = buffer[buffer.length - 1];
            if (number.indexOf(token) > -1) {
              buffer[buffer.length - 1] += token;
            } else if (sign.indexOf(token) > -1) {
              if (!command.type && !this.commands.length) {
                command.type = "L";
              }
              if (token === "-") {
                if (!command.type || lastBuffer.indexOf("-") > 0) {
                  isUnexpected = true;
                } else if (lastBuffer.length) {
                  buffer.push("-");
                } else {
                  buffer[buffer.length - 1] = token;
                }
              } else {
                if (!command.type || lastBuffer.length > 0) {
                  isUnexpected = true;
                } else {
                  continue;
                }
              }
            } else if (supportedCommands.indexOf(token) > -1) {
              if (command.type) {
                applyCommand.apply(this);
                command = { type: token };
              } else {
                command.type = token;
              }
            } else if (unsupportedCommands.indexOf(token) > -1) {
              throw new Error("Unsupported path command: " + token + ". Currently supported commands are " + supportedCommands.split("").join(", ") + ".");
            } else if (" ,	\n\r\f\v".indexOf(token) > -1) {
              buffer.push("");
            } else if (token === ".") {
              if (!command.type || lastBuffer.indexOf(token) > -1) {
                isUnexpected = true;
              } else {
                buffer[buffer.length - 1] += token;
              }
            } else {
              isUnexpected = true;
            }
            if (isUnexpected) {
              throw new Error("Unexpected character: " + token + " at offset " + i);
            }
          }
          applyCommand.apply(this);
          if (options.optimize) {
            this.commands = optimizeCommands(this.commands);
          }
          const flipY = options.flipY;
          let flipYBase = options.flipYBase;
          if (flipY === true && options.flipYBase === void 0) {
            const boundingBox = this.getBoundingBox();
            flipYBase = boundingBox.y1 + boundingBox.y2;
          }
          for (const i in this.commands) {
            const cmd = this.commands[i];
            for (const prop in cmd) {
              if (["x", "x1", "x2"].includes(prop)) {
                this.commands[i][prop] = options.x + cmd[prop] * options.scale;
              } else if (["y", "y1", "y2"].includes(prop)) {
                this.commands[i][prop] = options.y + (flipY ? flipYBase - cmd[prop] : cmd[prop]) * options.scale;
              }
            }
          }
          return this;
        };
        Path.fromSVG = function(path, options) {
          const newPath = new Path();
          return newPath.fromSVG(path, options);
        };
        Path.prototype.moveTo = function(x, y) {
          this.commands.push({
            type: "M",
            x,
            y
          });
        };
        Path.prototype.lineTo = function(x, y) {
          this.commands.push({
            type: "L",
            x,
            y
          });
        };
        Path.prototype.curveTo = Path.prototype.bezierCurveTo = function(x1, y1, x2, y2, x, y) {
          this.commands.push({
            type: "C",
            x1,
            y1,
            x2,
            y2,
            x,
            y
          });
        };
        Path.prototype.quadTo = Path.prototype.quadraticCurveTo = function(x1, y1, x, y) {
          this.commands.push({
            type: "Q",
            x1,
            y1,
            x,
            y
          });
        };
        Path.prototype.close = Path.prototype.closePath = function() {
          this.commands.push({
            type: "Z"
          });
        };
        Path.prototype.extend = function(pathOrCommands) {
          if (pathOrCommands.commands) {
            pathOrCommands = pathOrCommands.commands;
          } else if (pathOrCommands instanceof bbox_default) {
            const box = pathOrCommands;
            this.moveTo(box.x1, box.y1);
            this.lineTo(box.x2, box.y1);
            this.lineTo(box.x2, box.y2);
            this.lineTo(box.x1, box.y2);
            this.close();
            return;
          }
          Array.prototype.push.apply(this.commands, pathOrCommands);
        };
        Path.prototype.getBoundingBox = function() {
          const box = new bbox_default();
          let startX = 0;
          let startY = 0;
          let prevX = 0;
          let prevY = 0;
          for (let i = 0; i < this.commands.length; i++) {
            const cmd = this.commands[i];
            switch (cmd.type) {
              case "M":
                box.addPoint(cmd.x, cmd.y);
                startX = prevX = cmd.x;
                startY = prevY = cmd.y;
                break;
              case "L":
                box.addPoint(cmd.x, cmd.y);
                prevX = cmd.x;
                prevY = cmd.y;
                break;
              case "Q":
                box.addQuad(prevX, prevY, cmd.x1, cmd.y1, cmd.x, cmd.y);
                prevX = cmd.x;
                prevY = cmd.y;
                break;
              case "C":
                box.addBezier(prevX, prevY, cmd.x1, cmd.y1, cmd.x2, cmd.y2, cmd.x, cmd.y);
                prevX = cmd.x;
                prevY = cmd.y;
                break;
              case "Z":
                prevX = startX;
                prevY = startY;
                break;
              default:
                throw new Error("Unexpected path command " + cmd.type);
            }
          }
          if (box.isEmpty()) {
            box.addPoint(0, 0);
          }
          return box;
        };
        Path.prototype.draw = function(ctx) {
          const layers = this._layers;
          if (layers && layers.length) {
            for (let l = 0; l < layers.length; l++) {
              this.draw.call(layers[l], ctx);
            }
            return;
          }
          const image = this._image;
          if (image) {
            ctx.drawImage(image.image, image.x, image.y, image.width, image.height);
            return;
          }
          ctx.beginPath();
          for (let i = 0; i < this.commands.length; i += 1) {
            const cmd = this.commands[i];
            if (cmd.type === "M") {
              ctx.moveTo(cmd.x, cmd.y);
            } else if (cmd.type === "L") {
              ctx.lineTo(cmd.x, cmd.y);
            } else if (cmd.type === "C") {
              ctx.bezierCurveTo(cmd.x1, cmd.y1, cmd.x2, cmd.y2, cmd.x, cmd.y);
            } else if (cmd.type === "Q") {
              ctx.quadraticCurveTo(cmd.x1, cmd.y1, cmd.x, cmd.y);
            } else if (cmd.type === "Z" && this.stroke && this.strokeWidth) {
              ctx.closePath();
            }
          }
          if (this.fill) {
            ctx.fillStyle = this.fill;
            ctx.fill();
          }
          if (this.stroke) {
            ctx.strokeStyle = this.stroke;
            ctx.lineWidth = this.strokeWidth;
            ctx.stroke();
          }
        };
        Path.prototype.toPathData = function(options) {
          options = createSVGOutputOptions(options);
          function floatToString(v) {
            const rounded = roundDecimal(v, options.decimalPlaces);
            if (Math.round(v) === rounded) {
              return "" + rounded;
            } else {
              return rounded.toFixed(options.decimalPlaces);
            }
          }
          function packValues() {
            let s = "";
            for (let i = 0; i < arguments.length; i += 1) {
              const v = arguments[i];
              if (v >= 0 && i > 0) {
                s += " ";
              }
              s += floatToString(v);
            }
            return s;
          }
          let commandsCopy = this.commands;
          if (options.optimize) {
            commandsCopy = JSON.parse(JSON.stringify(this.commands));
            commandsCopy = optimizeCommands(commandsCopy);
          }
          const flipY = options.flipY;
          let flipYBase = options.flipYBase;
          if (flipY === true && flipYBase === void 0) {
            const tempPath = new Path();
            tempPath.extend(commandsCopy);
            const boundingBox = tempPath.getBoundingBox();
            flipYBase = boundingBox.y1 + boundingBox.y2;
          }
          let d = "";
          for (let i = 0; i < commandsCopy.length; i += 1) {
            const cmd = commandsCopy[i];
            if (cmd.type === "M") {
              d += "M" + packValues(
                cmd.x,
                flipY ? flipYBase - cmd.y : cmd.y
              );
            } else if (cmd.type === "L") {
              d += "L" + packValues(
                cmd.x,
                flipY ? flipYBase - cmd.y : cmd.y
              );
            } else if (cmd.type === "C") {
              d += "C" + packValues(
                cmd.x1,
                flipY ? flipYBase - cmd.y1 : cmd.y1,
                cmd.x2,
                flipY ? flipYBase - cmd.y2 : cmd.y2,
                cmd.x,
                flipY ? flipYBase - cmd.y : cmd.y
              );
            } else if (cmd.type === "Q") {
              d += "Q" + packValues(
                cmd.x1,
                flipY ? flipYBase - cmd.y1 : cmd.y1,
                cmd.x,
                flipY ? flipYBase - cmd.y : cmd.y
              );
            } else if (cmd.type === "Z") {
              d += "Z";
            }
          }
          return d;
        };
        Path.prototype.toSVG = function(options, pathData) {
          if (this._layers && this._layers.length) {
            console.warn("toSVG() does not support colr font layers yet");
          }
          if (this._image) {
            console.warn("toSVG() does not support SVG glyphs yet");
          }
          if (!pathData) {
            pathData = this.toPathData(options);
          }
          let svg = '<path d="';
          svg += pathData;
          svg += '"';
          if (this.fill !== void 0 && this.fill !== "black") {
            if (this.fill === null) {
              svg += ' fill="none"';
            } else {
              svg += ' fill="' + this.fill + '"';
            }
          }
          if (this.stroke) {
            svg += ' stroke="' + this.stroke + '" stroke-width="' + this.strokeWidth + '"';
          }
          svg += "/>";
          return svg;
        };
        Path.prototype.toDOMElement = function(options, pathData) {
          if (this._layers && this._layers.length) {
            console.warn("toDOMElement() does not support colr font layers yet");
          }
          if (!pathData) {
            pathData = this.toPathData(options);
          }
          const newPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
          newPath.setAttribute("d", pathData);
          if (this.fill !== void 0 && this.fill !== "black") {
            if (this.fill === null) {
              newPath.setAttribute("fill", "none");
            } else {
              newPath.setAttribute("fill", this.fill);
            }
          }
          if (this.stroke) {
            newPath.setAttribute("stroke", this.stroke);
            newPath.setAttribute("stroke-width", this.strokeWidth);
          }
          return newPath;
        };
        var path_default = Path;
        function fail(message) {
          throw new Error(message);
        }
        function argument(predicate, message) {
          if (!predicate) {
            fail(message);
          }
        }
        var check_default = { fail, argument, assert: argument };
        var LIMIT16 = 32768;
        var LIMIT32 = 2147483648;
        var MIN_16_16 = -(1 << 15);
        var MAX_16_16 = (1 << 15) - 1 + 1 / (1 << 16);
        var decode = {};
        var encode = {};
        var sizeOf = {};
        function constant(v) {
          return function() {
            return v;
          };
        }
        encode.BYTE = function(v) {
          check_default.argument(v >= 0 && v <= 255, "Byte value should be between 0 and 255.");
          return [v];
        };
        sizeOf.BYTE = constant(1);
        encode.CHAR = function(v) {
          return [v.charCodeAt(0)];
        };
        sizeOf.CHAR = constant(1);
        encode.CHARARRAY = function(v) {
          if (v === null || typeof v === "undefined") {
            v = "";
            console.warn("CHARARRAY with undefined or null value encountered and treated as an empty string. This is probably caused by a missing glyph name.");
          }
          const b = [];
          for (let i = 0; i < v.length; i += 1) {
            b[i] = v.charCodeAt(i);
          }
          return b;
        };
        sizeOf.CHARARRAY = function(v) {
          if (typeof v === "undefined") {
            return 0;
          }
          return v.length;
        };
        encode.USHORT = function(v) {
          return [v >> 8 & 255, v & 255];
        };
        sizeOf.USHORT = constant(2);
        encode.SHORT = function(v) {
          if (v >= LIMIT16) {
            v = -(2 * LIMIT16 - v);
          }
          return [v >> 8 & 255, v & 255];
        };
        sizeOf.SHORT = constant(2);
        encode.UINT24 = function(v) {
          return [v >> 16 & 255, v >> 8 & 255, v & 255];
        };
        sizeOf.UINT24 = constant(3);
        encode.ULONG = function(v) {
          return [v >> 24 & 255, v >> 16 & 255, v >> 8 & 255, v & 255];
        };
        sizeOf.ULONG = constant(4);
        encode.LONG = function(v) {
          if (v >= LIMIT32) {
            v = -(2 * LIMIT32 - v);
          }
          return [v >> 24 & 255, v >> 16 & 255, v >> 8 & 255, v & 255];
        };
        sizeOf.LONG = constant(4);
        encode.FLOAT = function(v) {
          if (v > MAX_16_16 || v < MIN_16_16) {
            throw new Error(`Value ${v} is outside the range of representable values in 16.16 format`);
          }
          const fixedValue = Math.round(v * (1 << 16)) << 0;
          return encode.ULONG(fixedValue);
        };
        sizeOf.FLOAT = sizeOf.ULONG;
        encode.FIXED = encode.ULONG;
        sizeOf.FIXED = sizeOf.ULONG;
        encode.FWORD = encode.SHORT;
        sizeOf.FWORD = sizeOf.SHORT;
        encode.UFWORD = encode.USHORT;
        sizeOf.UFWORD = sizeOf.USHORT;
        encode.F2DOT14 = function(v) {
          return encode.USHORT(v * 16384);
        };
        sizeOf.F2DOT14 = sizeOf.USHORT;
        encode.LONGDATETIME = function(v) {
          return [0, 0, 0, 0, v >> 24 & 255, v >> 16 & 255, v >> 8 & 255, v & 255];
        };
        sizeOf.LONGDATETIME = constant(8);
        encode.TAG = function(v) {
          check_default.argument(v.length === 4, "Tag should be exactly 4 ASCII characters.");
          return [
            v.charCodeAt(0),
            v.charCodeAt(1),
            v.charCodeAt(2),
            v.charCodeAt(3)
          ];
        };
        sizeOf.TAG = constant(4);
        encode.Card8 = encode.BYTE;
        sizeOf.Card8 = sizeOf.BYTE;
        encode.Card16 = encode.USHORT;
        sizeOf.Card16 = sizeOf.USHORT;
        encode.OffSize = encode.BYTE;
        sizeOf.OffSize = sizeOf.BYTE;
        encode.SID = encode.USHORT;
        sizeOf.SID = sizeOf.USHORT;
        encode.NUMBER = function(v) {
          if (v >= -107 && v <= 107) {
            return [v + 139];
          } else if (v >= 108 && v <= 1131) {
            v = v - 108;
            return [(v >> 8) + 247, v & 255];
          } else if (v >= -1131 && v <= -108) {
            v = -v - 108;
            return [(v >> 8) + 251, v & 255];
          } else if (v >= -32768 && v <= 32767) {
            return encode.NUMBER16(v);
          } else {
            return encode.NUMBER32(v);
          }
        };
        sizeOf.NUMBER = function(v) {
          return encode.NUMBER(v).length;
        };
        encode.NUMBER16 = function(v) {
          return [28, v >> 8 & 255, v & 255];
        };
        sizeOf.NUMBER16 = constant(3);
        encode.NUMBER32 = function(v) {
          return [29, v >> 24 & 255, v >> 16 & 255, v >> 8 & 255, v & 255];
        };
        sizeOf.NUMBER32 = constant(5);
        encode.REAL = function(v) {
          let value = v.toString();
          const m = /\.(\d*?)(?:9{5,20}|0{5,20})\d{0,2}(?:e(.+)|$)/.exec(value);
          if (m) {
            const epsilon = parseFloat("1e" + ((m[2] ? +m[2] : 0) + m[1].length));
            value = (Math.round(v * epsilon) / epsilon).toString();
          }
          let nibbles = "";
          for (let i = 0, ii = value.length; i < ii; i += 1) {
            const c = value[i];
            if (c === "e") {
              nibbles += value[++i] === "-" ? "c" : "b";
            } else if (c === ".") {
              nibbles += "a";
            } else if (c === "-") {
              nibbles += "e";
            } else {
              nibbles += c;
            }
          }
          nibbles += nibbles.length & 1 ? "f" : "ff";
          const out = [30];
          for (let i = 0, ii = nibbles.length; i < ii; i += 2) {
            out.push(parseInt(nibbles.substr(i, 2), 16));
          }
          return out;
        };
        sizeOf.REAL = function(v) {
          return encode.REAL(v).length;
        };
        encode.NAME = encode.CHARARRAY;
        sizeOf.NAME = sizeOf.CHARARRAY;
        encode.STRING = encode.CHARARRAY;
        sizeOf.STRING = sizeOf.CHARARRAY;
        decode.UTF8 = function(data2, offset, numBytes) {
          const codePoints = [];
          const numChars = numBytes;
          for (let j = 0; j < numChars; j++, offset += 1) {
            codePoints[j] = data2.getUint8(offset);
          }
          return String.fromCharCode.apply(null, codePoints);
        };
        decode.UTF16 = function(data2, offset, numBytes) {
          const codePoints = [];
          const numChars = numBytes / 2;
          for (let j = 0; j < numChars; j++, offset += 2) {
            codePoints[j] = data2.getUint16(offset);
          }
          return String.fromCharCode.apply(null, codePoints);
        };
        encode.UTF16 = function(v) {
          const b = [];
          for (let i = 0; i < v.length; i += 1) {
            const codepoint = v.charCodeAt(i);
            b[b.length] = codepoint >> 8 & 255;
            b[b.length] = codepoint & 255;
          }
          return b;
        };
        sizeOf.UTF16 = function(v) {
          return v.length * 2;
        };
        var eightBitMacEncodings = {
          "x-mac-croatian": (
            // Python: 'mac_croatian'
            "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\u0160\u2122\xB4\xA8\u2260\u017D\xD8\u221E\xB1\u2264\u2265\u2206\xB5\u2202\u2211\u220F\u0161\u222B\xAA\xBA\u03A9\u017E\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u0106\xAB\u010C\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u0110\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\uF8FF\xA9\u2044\u20AC\u2039\u203A\xC6\xBB\u2013\xB7\u201A\u201E\u2030\xC2\u0107\xC1\u010D\xC8\xCD\xCE\xCF\xCC\xD3\xD4\u0111\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u03C0\xCB\u02DA\xB8\xCA\xE6\u02C7"
          ),
          "x-mac-cyrillic": (
            // Python: 'mac_cyrillic'
            "\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F\u2020\xB0\u0490\xA3\xA7\u2022\xB6\u0406\xAE\xA9\u2122\u0402\u0452\u2260\u0403\u0453\u221E\xB1\u2264\u2265\u0456\xB5\u0491\u0408\u0404\u0454\u0407\u0457\u0409\u0459\u040A\u045A\u0458\u0405\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\u040B\u045B\u040C\u045C\u0455\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u201E\u040E\u045E\u040F\u045F\u2116\u0401\u0451\u044F\u0430\u0431\u0432\u0433\u0434\u0435\u0436\u0437\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u043F\u0440\u0441\u0442\u0443\u0444\u0445\u0446\u0447\u0448\u0449\u044A\u044B\u044C\u044D\u044E"
          ),
          "x-mac-gaelic": (
            // http://unicode.org/Public/MAPPINGS/VENDORS/APPLE/GAELIC.TXT
            "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u1E02\xB1\u2264\u2265\u1E03\u010A\u010B\u1E0A\u1E0B\u1E1E\u1E1F\u0120\u0121\u1E40\xE6\xF8\u1E41\u1E56\u1E57\u027C\u0192\u017F\u1E60\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\u1E61\u1E9B\xFF\u0178\u1E6A\u20AC\u2039\u203A\u0176\u0177\u1E6B\xB7\u1EF2\u1EF3\u204A\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\u2663\xD2\xDA\xDB\xD9\u0131\xDD\xFD\u0174\u0175\u1E84\u1E85\u1E80\u1E81\u1E82\u1E83"
          ),
          "x-mac-greek": (
            // Python: 'mac_greek'
            "\xC4\xB9\xB2\xC9\xB3\xD6\xDC\u0385\xE0\xE2\xE4\u0384\xA8\xE7\xE9\xE8\xEA\xEB\xA3\u2122\xEE\xEF\u2022\xBD\u2030\xF4\xF6\xA6\u20AC\xF9\xFB\xFC\u2020\u0393\u0394\u0398\u039B\u039E\u03A0\xDF\xAE\xA9\u03A3\u03AA\xA7\u2260\xB0\xB7\u0391\xB1\u2264\u2265\xA5\u0392\u0395\u0396\u0397\u0399\u039A\u039C\u03A6\u03AB\u03A8\u03A9\u03AC\u039D\xAC\u039F\u03A1\u2248\u03A4\xAB\xBB\u2026\xA0\u03A5\u03A7\u0386\u0388\u0153\u2013\u2015\u201C\u201D\u2018\u2019\xF7\u0389\u038A\u038C\u038E\u03AD\u03AE\u03AF\u03CC\u038F\u03CD\u03B1\u03B2\u03C8\u03B4\u03B5\u03C6\u03B3\u03B7\u03B9\u03BE\u03BA\u03BB\u03BC\u03BD\u03BF\u03C0\u03CE\u03C1\u03C3\u03C4\u03B8\u03C9\u03C2\u03C7\u03C5\u03B6\u03CA\u03CB\u0390\u03B0\xAD"
          ),
          "x-mac-icelandic": (
            // Python: 'mac_iceland'
            "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\xDD\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\xD0\xF0\xDE\xFE\xFD\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7"
          ),
          "x-mac-inuit": (
            // http://unicode.org/Public/MAPPINGS/VENDORS/APPLE/INUIT.TXT
            "\u1403\u1404\u1405\u1406\u140A\u140B\u1431\u1432\u1433\u1434\u1438\u1439\u1449\u144E\u144F\u1450\u1451\u1455\u1456\u1466\u146D\u146E\u146F\u1470\u1472\u1473\u1483\u148B\u148C\u148D\u148E\u1490\u1491\xB0\u14A1\u14A5\u14A6\u2022\xB6\u14A7\xAE\xA9\u2122\u14A8\u14AA\u14AB\u14BB\u14C2\u14C3\u14C4\u14C5\u14C7\u14C8\u14D0\u14EF\u14F0\u14F1\u14F2\u14F4\u14F5\u1505\u14D5\u14D6\u14D7\u14D8\u14DA\u14DB\u14EA\u1528\u1529\u152A\u152B\u152D\u2026\xA0\u152E\u153E\u1555\u1556\u1557\u2013\u2014\u201C\u201D\u2018\u2019\u1558\u1559\u155A\u155D\u1546\u1547\u1548\u1549\u154B\u154C\u1550\u157F\u1580\u1581\u1582\u1583\u1584\u1585\u158F\u1590\u1591\u1592\u1593\u1594\u1595\u1671\u1672\u1673\u1674\u1675\u1676\u1596\u15A0\u15A1\u15A2\u15A3\u15A4\u15A5\u15A6\u157C\u0141\u0142"
          ),
          "x-mac-ce": (
            // Python: 'mac_latin2'
            "\xC4\u0100\u0101\xC9\u0104\xD6\xDC\xE1\u0105\u010C\xE4\u010D\u0106\u0107\xE9\u0179\u017A\u010E\xED\u010F\u0112\u0113\u0116\xF3\u0117\xF4\xF6\xF5\xFA\u011A\u011B\xFC\u2020\xB0\u0118\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\u0119\xA8\u2260\u0123\u012E\u012F\u012A\u2264\u2265\u012B\u0136\u2202\u2211\u0142\u013B\u013C\u013D\u013E\u0139\u013A\u0145\u0146\u0143\xAC\u221A\u0144\u0147\u2206\xAB\xBB\u2026\xA0\u0148\u0150\xD5\u0151\u014C\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\u014D\u0154\u0155\u0158\u2039\u203A\u0159\u0156\u0157\u0160\u201A\u201E\u0161\u015A\u015B\xC1\u0164\u0165\xCD\u017D\u017E\u016A\xD3\xD4\u016B\u016E\xDA\u016F\u0170\u0171\u0172\u0173\xDD\xFD\u0137\u017B\u0141\u017C\u0122\u02C7"
          ),
          macintosh: (
            // Python: 'mac_roman'
            "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\u2039\u203A\uFB01\uFB02\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7"
          ),
          "x-mac-romanian": (
            // Python: 'mac_romanian'
            "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\u0102\u0218\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\u0103\u0219\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\u2039\u203A\u021A\u021B\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7"
          ),
          "x-mac-turkish": (
            // Python: 'mac_turkish'
            "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u011E\u011F\u0130\u0131\u015E\u015F\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\uF8A0\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7"
          )
        };
        decode.MACSTRING = function(dataView, offset, dataLength, encoding) {
          const table = eightBitMacEncodings[encoding];
          if (table === void 0) {
            return void 0;
          }
          let result = "";
          for (let i = 0; i < dataLength; i++) {
            const c = dataView.getUint8(offset + i);
            if (c <= 127) {
              result += String.fromCharCode(c);
            } else {
              result += table[c & 127];
            }
          }
          return result;
        };
        var macEncodingTableCache = typeof WeakMap === "function" && /* @__PURE__ */ new WeakMap();
        var macEncodingCacheKeys;
        var getMacEncodingTable = function(encoding) {
          if (!macEncodingCacheKeys) {
            macEncodingCacheKeys = {};
            for (let e in eightBitMacEncodings) {
              macEncodingCacheKeys[e] = new String(e);
            }
          }
          const cacheKey = macEncodingCacheKeys[encoding];
          if (cacheKey === void 0) {
            return void 0;
          }
          if (macEncodingTableCache) {
            const cachedTable = macEncodingTableCache.get(cacheKey);
            if (cachedTable !== void 0) {
              return cachedTable;
            }
          }
          const decodingTable = eightBitMacEncodings[encoding];
          if (decodingTable === void 0) {
            return void 0;
          }
          const encodingTable = {};
          for (let i = 0; i < decodingTable.length; i++) {
            encodingTable[decodingTable.charCodeAt(i)] = i + 128;
          }
          if (macEncodingTableCache) {
            macEncodingTableCache.set(cacheKey, encodingTable);
          }
          return encodingTable;
        };
        encode.MACSTRING = function(str, encoding) {
          const table = getMacEncodingTable(encoding);
          if (table === void 0) {
            return void 0;
          }
          const result = [];
          for (let i = 0; i < str.length; i++) {
            let c = str.charCodeAt(i);
            if (c >= 128) {
              c = table[c];
              if (c === void 0) {
                return void 0;
              }
            }
            result[i] = c;
          }
          return result;
        };
        sizeOf.MACSTRING = function(str, encoding) {
          const b = encode.MACSTRING(str, encoding);
          if (b !== void 0) {
            return b.length;
          } else {
            return 0;
          }
        };
        function isByteEncodable(value) {
          return value >= -128 && value <= 127;
        }
        function encodeVarDeltaRunAsZeroes(deltas, pos, result) {
          let runLength = 0;
          const numDeltas = deltas.length;
          while (pos < numDeltas && runLength < 64 && deltas[pos] === 0) {
            ++pos;
            ++runLength;
          }
          result.push(128 | runLength - 1);
          return pos;
        }
        function encodeVarDeltaRunAsBytes(deltas, offset, result) {
          let runLength = 0;
          const numDeltas = deltas.length;
          let pos = offset;
          while (pos < numDeltas && runLength < 64) {
            const value = deltas[pos];
            if (!isByteEncodable(value)) {
              break;
            }
            if (value === 0 && pos + 1 < numDeltas && deltas[pos + 1] === 0) {
              break;
            }
            ++pos;
            ++runLength;
          }
          result.push(runLength - 1);
          for (let i = offset; i < pos; ++i) {
            result.push(deltas[i] + 256 & 255);
          }
          return pos;
        }
        function encodeVarDeltaRunAsWords(deltas, offset, result) {
          let runLength = 0;
          const numDeltas = deltas.length;
          let pos = offset;
          while (pos < numDeltas && runLength < 64) {
            const value = deltas[pos];
            if (value === 0) {
              break;
            }
            if (isByteEncodable(value) && pos + 1 < numDeltas && isByteEncodable(deltas[pos + 1])) {
              break;
            }
            ++pos;
            ++runLength;
          }
          result.push(64 | runLength - 1);
          for (let i = offset; i < pos; ++i) {
            const val = deltas[i];
            result.push(val + 65536 >> 8 & 255, val + 256 & 255);
          }
          return pos;
        }
        encode.VARDELTAS = function(deltas) {
          let pos = 0;
          const result = [];
          while (pos < deltas.length) {
            const value = deltas[pos];
            if (value === 0) {
              pos = encodeVarDeltaRunAsZeroes(deltas, pos, result);
            } else if (value >= -128 && value <= 127) {
              pos = encodeVarDeltaRunAsBytes(deltas, pos, result);
            } else {
              pos = encodeVarDeltaRunAsWords(deltas, pos, result);
            }
          }
          return result;
        };
        encode.INDEX = function(l) {
          let offset = 1;
          const offsets2 = [offset];
          const data2 = [];
          for (let i = 0; i < l.length; i += 1) {
            const v = encode.OBJECT(l[i]);
            Array.prototype.push.apply(data2, v);
            offset += v.length;
            offsets2.push(offset);
          }
          if (data2.length === 0) {
            return [0, 0];
          }
          const encodedOffsets = [];
          const offSize = 1 + Math.floor(Math.log(offset) / Math.log(2)) / 8 | 0;
          const offsetEncoder = [void 0, encode.BYTE, encode.USHORT, encode.UINT24, encode.ULONG][offSize];
          for (let i = 0; i < offsets2.length; i += 1) {
            const encodedOffset = offsetEncoder(offsets2[i]);
            Array.prototype.push.apply(encodedOffsets, encodedOffset);
          }
          return Array.prototype.concat(
            encode.Card16(l.length),
            encode.OffSize(offSize),
            encodedOffsets,
            data2
          );
        };
        sizeOf.INDEX = function(v) {
          return encode.INDEX(v).length;
        };
        encode.DICT = function(m) {
          let d = [];
          const keys = Object.keys(m);
          const length = keys.length;
          for (let i = 0; i < length; i += 1) {
            const k = parseInt(keys[i], 0);
            const v = m[k];
            const enc1 = encode.OPERAND(v.value, v.type);
            const enc2 = encode.OPERATOR(k);
            for (let j = 0; j < enc1.length; j++) {
              d.push(enc1[j]);
            }
            for (let j = 0; j < enc2.length; j++) {
              d.push(enc2[j]);
            }
          }
          return d;
        };
        sizeOf.DICT = function(m) {
          return encode.DICT(m).length;
        };
        encode.OPERATOR = function(v) {
          if (v < 1200) {
            return [v];
          } else {
            return [12, v - 1200];
          }
        };
        encode.OPERAND = function(v, type) {
          let d = [];
          if (Array.isArray(type)) {
            for (let i = 0; i < type.length; i += 1) {
              check_default.argument(v.length === type.length, "Not enough arguments given for type" + type);
              const enc1 = encode.OPERAND(v[i], type[i]);
              for (let j = 0; j < enc1.length; j++) {
                d.push(enc1[j]);
              }
            }
          } else {
            if (type === "SID") {
              const enc1 = encode.NUMBER(v);
              for (let j = 0; j < enc1.length; j++) {
                d.push(enc1[j]);
              }
            } else if (type === "offset") {
              const enc1 = encode.NUMBER32(v);
              for (let j = 0; j < enc1.length; j++) {
                d.push(enc1[j]);
              }
            } else if (type === "number") {
              const enc1 = encode.NUMBER(v);
              for (let j = 0; j < enc1.length; j++) {
                d.push(enc1[j]);
              }
            } else if (type === "real") {
              const enc1 = encode.REAL(v);
              for (let j = 0; j < enc1.length; j++) {
                d.push(enc1[j]);
              }
            } else {
              throw new Error("Unknown operand type " + type);
            }
          }
          return d;
        };
        encode.OP = encode.BYTE;
        sizeOf.OP = sizeOf.BYTE;
        var wmm = typeof WeakMap === "function" && /* @__PURE__ */ new WeakMap();
        encode.CHARSTRING = function(ops) {
          if (wmm) {
            const cachedValue = wmm.get(ops);
            if (cachedValue !== void 0) {
              return cachedValue;
            }
          }
          let d = [];
          const length = ops.length;
          for (let i = 0; i < length; i += 1) {
            const op = ops[i];
            const enc1 = encode[op.type](op.value);
            for (let j = 0; j < enc1.length; j++) {
              d.push(enc1[j]);
            }
          }
          if (wmm) {
            wmm.set(ops, d);
          }
          return d;
        };
        sizeOf.CHARSTRING = function(ops) {
          return encode.CHARSTRING(ops).length;
        };
        encode.OBJECT = function(v) {
          const encodingFunction = encode[v.type];
          check_default.argument(encodingFunction !== void 0, "No encoding function for type " + v.type);
          return encodingFunction(v.value);
        };
        sizeOf.OBJECT = function(v) {
          const sizeOfFunction = sizeOf[v.type];
          check_default.argument(sizeOfFunction !== void 0, "No sizeOf function for type " + v.type);
          return sizeOfFunction(v.value);
        };
        encode.TABLE = function(table) {
          let d = [];
          const length = (table.fields || []).length;
          const subtables = [];
          const subtableOffsets = [];
          for (let i = 0; i < length; i += 1) {
            const field = table.fields[i];
            const encodingFunction = encode[field.type];
            check_default.argument(encodingFunction !== void 0, "No encoding function for field type " + field.type + " (" + field.name + ")");
            let value = table[field.name];
            if (value === void 0) {
              value = field.value;
            }
            const bytes = encodingFunction(value);
            if (field.type === "TABLE") {
              if (value.fields !== null) {
                subtableOffsets.push(d.length);
                subtables.push(bytes);
              }
              d.push(...[0, 0]);
            } else {
              for (let j = 0; j < bytes.length; j++) {
                d.push(bytes[j]);
              }
            }
          }
          for (let i = 0; i < subtables.length; i += 1) {
            const o = subtableOffsets[i];
            const offset = d.length;
            check_default.argument(offset < 65536, "Table " + table.tableName + " too big.");
            d[o] = offset >> 8;
            d[o + 1] = offset & 255;
            for (let j = 0; j < subtables[i].length; j++) {
              d.push(subtables[i][j]);
            }
          }
          return d;
        };
        sizeOf.TABLE = function(table) {
          let numBytes = 0;
          const length = (table.fields || []).length;
          for (let i = 0; i < length; i += 1) {
            const field = table.fields[i];
            const sizeOfFunction = sizeOf[field.type];
            check_default.argument(sizeOfFunction !== void 0, "No sizeOf function for field type " + field.type + " (" + field.name + ")");
            let value = table[field.name];
            if (value === void 0) {
              value = field.value;
            }
            numBytes += sizeOfFunction(value);
            if (field.type === "TABLE") {
              numBytes += 2;
            }
          }
          return numBytes;
        };
        encode.RECORD = encode.TABLE;
        sizeOf.RECORD = sizeOf.TABLE;
        encode.LITERAL = function(v) {
          return v;
        };
        sizeOf.LITERAL = function(v) {
          return v.length;
        };
        function Table(tableName, fields, options) {
          if (fields && fields.length) {
            for (let i = 0; i < fields.length; i += 1) {
              const field = fields[i];
              this[field.name] = field.value;
            }
          }
          this.tableName = tableName;
          this.fields = fields;
          if (options) {
            const optionKeys = Object.keys(options);
            for (let i = 0; i < optionKeys.length; i += 1) {
              const k = optionKeys[i];
              const v = options[k];
              if (this[k] !== void 0) {
                this[k] = v;
              }
            }
          }
        }
        Table.prototype.encode = function() {
          return encode.TABLE(this);
        };
        Table.prototype.sizeOf = function() {
          return sizeOf.TABLE(this);
        };
        function ushortList(itemName, list, count) {
          if (count === void 0) {
            count = list.length;
          }
          const fields = new Array(list.length + 1);
          fields[0] = { name: itemName + "Count", type: "USHORT", value: count };
          for (let i = 0; i < list.length; i++) {
            fields[i + 1] = { name: itemName + i, type: "USHORT", value: list[i] };
          }
          return fields;
        }
        function tableList(itemName, records, itemCallback) {
          const count = records.length;
          const fields = new Array(count + 1);
          fields[0] = { name: itemName + "Count", type: "USHORT", value: count };
          for (let i = 0; i < count; i++) {
            fields[i + 1] = { name: itemName + i, type: "TABLE", value: itemCallback(records[i], i) };
          }
          return fields;
        }
        function recordList(itemName, records, itemCallback) {
          const count = records.length;
          let fields = [];
          fields[0] = { name: itemName + "Count", type: "USHORT", value: count };
          for (let i = 0; i < count; i++) {
            fields = fields.concat(itemCallback(records[i], i));
          }
          return fields;
        }
        function Coverage(coverageTable) {
          if (coverageTable.format === 1) {
            Table.call(
              this,
              "coverageTable",
              [{ name: "coverageFormat", type: "USHORT", value: 1 }].concat(ushortList("glyph", coverageTable.glyphs))
            );
          } else if (coverageTable.format === 2) {
            Table.call(
              this,
              "coverageTable",
              [{ name: "coverageFormat", type: "USHORT", value: 2 }].concat(recordList("rangeRecord", coverageTable.ranges, function(RangeRecord, i) {
                return [
                  { name: "startGlyphID" + i, type: "USHORT", value: RangeRecord.start },
                  { name: "endGlyphID" + i, type: "USHORT", value: RangeRecord.end },
                  { name: "startCoverageIndex" + i, type: "USHORT", value: RangeRecord.index }
                ];
              }))
            );
          } else {
            check_default.assert(false, "Coverage format must be 1 or 2.");
          }
        }
        Coverage.prototype = Object.create(Table.prototype);
        Coverage.prototype.constructor = Coverage;
        function ScriptList(scriptListTable) {
          Table.call(
            this,
            "scriptListTable",
            recordList("scriptRecord", scriptListTable, function(scriptRecord, i) {
              const script = scriptRecord.script;
              let defaultLangSys = script.defaultLangSys;
              check_default.assert(!!defaultLangSys, "Unable to write GSUB: script " + scriptRecord.tag + " has no default language system.");
              return [
                { name: "scriptTag" + i, type: "TAG", value: scriptRecord.tag },
                { name: "script" + i, type: "TABLE", value: new Table("scriptTable", [
                  { name: "defaultLangSys", type: "TABLE", value: new Table("defaultLangSys", [
                    { name: "lookupOrder", type: "USHORT", value: 0 },
                    { name: "reqFeatureIndex", type: "USHORT", value: defaultLangSys.reqFeatureIndex }
                  ].concat(ushortList("featureIndex", defaultLangSys.featureIndexes))) }
                ].concat(recordList("langSys", script.langSysRecords, function(langSysRecord, i2) {
                  const langSys = langSysRecord.langSys;
                  return [
                    { name: "langSysTag" + i2, type: "TAG", value: langSysRecord.tag },
                    { name: "langSys" + i2, type: "TABLE", value: new Table("langSys", [
                      { name: "lookupOrder", type: "USHORT", value: 0 },
                      { name: "reqFeatureIndex", type: "USHORT", value: langSys.reqFeatureIndex }
                    ].concat(ushortList("featureIndex", langSys.featureIndexes))) }
                  ];
                }))) }
              ];
            })
          );
        }
        ScriptList.prototype = Object.create(Table.prototype);
        ScriptList.prototype.constructor = ScriptList;
        function FeatureList(featureListTable) {
          Table.call(
            this,
            "featureListTable",
            recordList("featureRecord", featureListTable, function(featureRecord, i) {
              const feature = featureRecord.feature;
              return [
                { name: "featureTag" + i, type: "TAG", value: featureRecord.tag },
                { name: "feature" + i, type: "TABLE", value: new Table("featureTable", [
                  { name: "featureParams", type: "USHORT", value: feature.featureParams }
                ].concat(ushortList("lookupListIndex", feature.lookupListIndexes))) }
              ];
            })
          );
        }
        FeatureList.prototype = Object.create(Table.prototype);
        FeatureList.prototype.constructor = FeatureList;
        function LookupList(lookupListTable, subtableMakers3) {
          Table.call(this, "lookupListTable", tableList("lookup", lookupListTable, function(lookupTable) {
            let subtableCallback = subtableMakers3[lookupTable.lookupType];
            check_default.assert(!!subtableCallback, "Unable to write GSUB lookup type " + lookupTable.lookupType + " tables.");
            return new Table("lookupTable", [
              { name: "lookupType", type: "USHORT", value: lookupTable.lookupType },
              { name: "lookupFlag", type: "USHORT", value: lookupTable.lookupFlag }
            ].concat(tableList("subtable", lookupTable.subtables, subtableCallback)));
          }));
        }
        LookupList.prototype = Object.create(Table.prototype);
        LookupList.prototype.constructor = LookupList;
        function ClassDef(classDefTable) {
          if (classDefTable.format === 1) {
            Table.call(
              this,
              "classDefTable",
              [
                { name: "classFormat", type: "USHORT", value: 1 },
                { name: "startGlyphID", type: "USHORT", value: classDefTable.startGlyph }
              ].concat(ushortList("glyph", classDefTable.classes))
            );
          } else if (classDefTable.format === 2) {
            Table.call(
              this,
              "classDefTable",
              [{ name: "classFormat", type: "USHORT", value: 2 }].concat(recordList("rangeRecord", classDefTable.ranges, function(RangeRecord, i) {
                return [
                  { name: "startGlyphID" + i, type: "USHORT", value: RangeRecord.start },
                  { name: "endGlyphID" + i, type: "USHORT", value: RangeRecord.end },
                  { name: "class" + i, type: "USHORT", value: RangeRecord.classId }
                ];
              }))
            );
          } else {
            check_default.assert(false, "Class format must be 1 or 2.");
          }
        }
        ClassDef.prototype = Object.create(Table.prototype);
        ClassDef.prototype.constructor = ClassDef;
        var table_default = {
          Table,
          Record: Table,
          Coverage,
          ClassDef,
          ScriptList,
          FeatureList,
          LookupList,
          ushortList,
          tableList,
          recordList
        };
        function getByte(dataView, offset) {
          return dataView.getUint8(offset);
        }
        function getUShort(dataView, offset) {
          return dataView.getUint16(offset, false);
        }
        function getShort(dataView, offset) {
          return dataView.getInt16(offset, false);
        }
        function getUInt24(dataView, offset) {
          return (dataView.getUint16(offset) << 8) + dataView.getUint8(offset + 2);
        }
        function getULong(dataView, offset) {
          return dataView.getUint32(offset, false);
        }
        function getLong(dataView, offset) {
          return dataView.getInt32(offset, false);
        }
        function getFixed(dataView, offset) {
          const decimal = dataView.getInt16(offset, false);
          const fraction = dataView.getUint16(offset + 2, false);
          return decimal + fraction / 65535;
        }
        function getTag(dataView, offset) {
          let tag = "";
          for (let i = offset; i < offset + 4; i += 1) {
            tag += String.fromCharCode(dataView.getInt8(i));
          }
          return tag;
        }
        function getOffset(dataView, offset, offSize) {
          let v = 0;
          for (let i = 0; i < offSize; i += 1) {
            v <<= 8;
            v += dataView.getUint8(offset + i);
          }
          return v;
        }
        function getBytes(dataView, startOffset, endOffset) {
          const bytes = [];
          for (let i = startOffset; i < endOffset; i += 1) {
            bytes.push(dataView.getUint8(i));
          }
          return bytes;
        }
        function bytesToString(bytes) {
          let s = "";
          for (let i = 0; i < bytes.length; i += 1) {
            s += String.fromCharCode(bytes[i]);
          }
          return s;
        }
        var typeOffsets = {
          byte: 1,
          uShort: 2,
          f2dot14: 2,
          short: 2,
          uInt24: 3,
          uLong: 4,
          fixed: 4,
          longDateTime: 8,
          tag: 4
        };
        var masks = {
          LONG_WORDS: 32768,
          WORD_DELTA_COUNT_MASK: 32767,
          SHARED_POINT_NUMBERS: 32768,
          COUNT_MASK: 4095,
          EMBEDDED_PEAK_TUPLE: 32768,
          INTERMEDIATE_REGION: 16384,
          PRIVATE_POINT_NUMBERS: 8192,
          TUPLE_INDEX_MASK: 4095,
          POINTS_ARE_WORDS: 128,
          POINT_RUN_COUNT_MASK: 127,
          DELTAS_ARE_ZERO: 128,
          DELTAS_ARE_WORDS: 64,
          DELTA_RUN_COUNT_MASK: 63,
          INNER_INDEX_BIT_COUNT_MASK: 15,
          MAP_ENTRY_SIZE_MASK: 48
        };
        function Parser(data2, offset) {
          this.data = data2;
          this.offset = offset;
          this.relativeOffset = 0;
        }
        Parser.prototype.parseByte = function() {
          const v = this.data.getUint8(this.offset + this.relativeOffset);
          this.relativeOffset += 1;
          return v;
        };
        Parser.prototype.parseChar = function() {
          const v = this.data.getInt8(this.offset + this.relativeOffset);
          this.relativeOffset += 1;
          return v;
        };
        Parser.prototype.parseCard8 = Parser.prototype.parseByte;
        Parser.prototype.parseUShort = function() {
          const v = this.data.getUint16(this.offset + this.relativeOffset);
          this.relativeOffset += 2;
          return v;
        };
        Parser.prototype.parseCard16 = Parser.prototype.parseUShort;
        Parser.prototype.parseSID = Parser.prototype.parseUShort;
        Parser.prototype.parseOffset16 = Parser.prototype.parseUShort;
        Parser.prototype.parseShort = function() {
          const v = this.data.getInt16(this.offset + this.relativeOffset);
          this.relativeOffset += 2;
          return v;
        };
        Parser.prototype.parseF2Dot14 = function() {
          const v = this.data.getInt16(this.offset + this.relativeOffset) / 16384;
          this.relativeOffset += 2;
          return v;
        };
        Parser.prototype.parseUInt24 = function() {
          const v = getUInt24(this.data, this.offset + this.relativeOffset);
          this.relativeOffset += 3;
          return v;
        };
        Parser.prototype.parseULong = function() {
          const v = getULong(this.data, this.offset + this.relativeOffset);
          this.relativeOffset += 4;
          return v;
        };
        Parser.prototype.parseLong = function() {
          const v = getLong(this.data, this.offset + this.relativeOffset);
          this.relativeOffset += 4;
          return v;
        };
        Parser.prototype.parseOffset32 = Parser.prototype.parseULong;
        Parser.prototype.parseFixed = function() {
          const v = getFixed(this.data, this.offset + this.relativeOffset);
          this.relativeOffset += 4;
          return v;
        };
        Parser.prototype.parseString = function(length) {
          const dataView = this.data;
          const offset = this.offset + this.relativeOffset;
          let string = "";
          this.relativeOffset += length;
          for (let i = 0; i < length; i++) {
            string += String.fromCharCode(dataView.getUint8(offset + i));
          }
          return string;
        };
        Parser.prototype.parseTag = function() {
          return this.parseString(4);
        };
        Parser.prototype.parseLongDateTime = function() {
          let v = getULong(this.data, this.offset + this.relativeOffset + 4);
          v -= 2082844800;
          this.relativeOffset += 8;
          return v;
        };
        Parser.prototype.parseVersion = function(minorBase) {
          const major = getUShort(this.data, this.offset + this.relativeOffset);
          const minor = getUShort(this.data, this.offset + this.relativeOffset + 2);
          this.relativeOffset += 4;
          if (minorBase === void 0) minorBase = 4096;
          return major + minor / minorBase / 10;
        };
        Parser.prototype.skip = function(type, amount) {
          if (amount === void 0) {
            amount = 1;
          }
          this.relativeOffset += typeOffsets[type] * amount;
        };
        Parser.prototype.parseULongList = function(count) {
          if (count === void 0) {
            count = this.parseULong();
          }
          const offsets2 = new Array(count);
          const dataView = this.data;
          let offset = this.offset + this.relativeOffset;
          for (let i = 0; i < count; i++) {
            offsets2[i] = dataView.getUint32(offset);
            offset += 4;
          }
          this.relativeOffset += count * 4;
          return offsets2;
        };
        Parser.prototype.parseOffset16List = Parser.prototype.parseUShortList = function(count) {
          if (count === void 0) {
            count = this.parseUShort();
          }
          const offsets2 = new Array(count);
          const dataView = this.data;
          let offset = this.offset + this.relativeOffset;
          for (let i = 0; i < count; i++) {
            offsets2[i] = dataView.getUint16(offset);
            offset += 2;
          }
          this.relativeOffset += count * 2;
          return offsets2;
        };
        Parser.prototype.parseShortList = function(count) {
          const list = new Array(count);
          const dataView = this.data;
          let offset = this.offset + this.relativeOffset;
          for (let i = 0; i < count; i++) {
            list[i] = dataView.getInt16(offset);
            offset += 2;
          }
          this.relativeOffset += count * 2;
          return list;
        };
        Parser.prototype.parseByteList = function(count) {
          const list = new Array(count);
          const dataView = this.data;
          let offset = this.offset + this.relativeOffset;
          for (let i = 0; i < count; i++) {
            list[i] = dataView.getUint8(offset++);
          }
          this.relativeOffset += count;
          return list;
        };
        Parser.prototype.parseList = function(count, itemCallback) {
          if (!itemCallback) {
            itemCallback = count;
            count = this.parseUShort();
          }
          const list = new Array(count);
          for (let i = 0; i < count; i++) {
            list[i] = itemCallback.call(this);
          }
          return list;
        };
        Parser.prototype.parseList32 = function(count, itemCallback) {
          if (!itemCallback) {
            itemCallback = count;
            count = this.parseULong();
          }
          const list = new Array(count);
          for (let i = 0; i < count; i++) {
            list[i] = itemCallback.call(this);
          }
          return list;
        };
        Parser.prototype.parseRecordList = function(count, recordDescription) {
          if (!recordDescription) {
            recordDescription = count;
            count = this.parseUShort();
          }
          const records = new Array(count);
          const fields = Object.keys(recordDescription);
          for (let i = 0; i < count; i++) {
            const rec = {};
            for (let j = 0; j < fields.length; j++) {
              const fieldName = fields[j];
              const fieldType = recordDescription[fieldName];
              rec[fieldName] = fieldType.call(this);
            }
            records[i] = rec;
          }
          return records;
        };
        Parser.prototype.parseRecordList32 = function(count, recordDescription) {
          if (!recordDescription) {
            recordDescription = count;
            count = this.parseULong();
          }
          const records = new Array(count);
          const fields = Object.keys(recordDescription);
          for (let i = 0; i < count; i++) {
            const rec = {};
            for (let j = 0; j < fields.length; j++) {
              const fieldName = fields[j];
              const fieldType = recordDescription[fieldName];
              rec[fieldName] = fieldType.call(this);
            }
            records[i] = rec;
          }
          return records;
        };
        Parser.prototype.parseTupleRecords = function(tupleCount, axisCount) {
          let tuples = [];
          for (let i = 0; i < tupleCount; i++) {
            let tuple = [];
            for (let axisIndex = 0; axisIndex < axisCount; axisIndex++) {
              tuple.push(this.parseF2Dot14());
            }
            tuples.push(tuple);
          }
          return tuples;
        };
        Parser.prototype.parseStruct = function(description) {
          if (typeof description === "function") {
            return description.call(this);
          } else {
            const fields = Object.keys(description);
            const struct = {};
            for (let j = 0; j < fields.length; j++) {
              const fieldName = fields[j];
              const fieldType = description[fieldName];
              struct[fieldName] = fieldType.call(this);
            }
            return struct;
          }
        };
        Parser.prototype.parseValueRecord = function(valueFormat) {
          if (valueFormat === void 0) {
            valueFormat = this.parseUShort();
          }
          if (valueFormat === 0) {
            return;
          }
          const valueRecord = {};
          if (valueFormat & 1) {
            valueRecord.xPlacement = this.parseShort();
          }
          if (valueFormat & 2) {
            valueRecord.yPlacement = this.parseShort();
          }
          if (valueFormat & 4) {
            valueRecord.xAdvance = this.parseShort();
          }
          if (valueFormat & 8) {
            valueRecord.yAdvance = this.parseShort();
          }
          if (valueFormat & 16) {
            valueRecord.xPlaDevice = void 0;
            this.parseShort();
          }
          if (valueFormat & 32) {
            valueRecord.yPlaDevice = void 0;
            this.parseShort();
          }
          if (valueFormat & 64) {
            valueRecord.xAdvDevice = void 0;
            this.parseShort();
          }
          if (valueFormat & 128) {
            valueRecord.yAdvDevice = void 0;
            this.parseShort();
          }
          return valueRecord;
        };
        Parser.prototype.parseValueRecordList = function() {
          const valueFormat = this.parseUShort();
          const valueCount = this.parseUShort();
          const values = new Array(valueCount);
          for (let i = 0; i < valueCount; i++) {
            values[i] = this.parseValueRecord(valueFormat);
          }
          return values;
        };
        Parser.prototype.parsePointer = function(description) {
          const structOffset = this.parseOffset16();
          if (structOffset > 0) {
            return new Parser(this.data, this.offset + structOffset).parseStruct(description);
          }
          return void 0;
        };
        Parser.prototype.parsePointer32 = function(description) {
          const structOffset = this.parseOffset32();
          if (structOffset > 0) {
            return new Parser(this.data, this.offset + structOffset).parseStruct(description);
          }
          return void 0;
        };
        Parser.prototype.parseListOfLists = function(itemCallback) {
          const offsets2 = this.parseOffset16List();
          const count = offsets2.length;
          const relativeOffset = this.relativeOffset;
          const list = new Array(count);
          for (let i = 0; i < count; i++) {
            const start = offsets2[i];
            if (start === 0) {
              list[i] = void 0;
              continue;
            }
            this.relativeOffset = start;
            if (itemCallback) {
              const subOffsets = this.parseOffset16List();
              const subList = new Array(subOffsets.length);
              for (let j = 0; j < subOffsets.length; j++) {
                this.relativeOffset = start + subOffsets[j];
                subList[j] = itemCallback.call(this);
              }
              list[i] = subList;
            } else {
              list[i] = this.parseUShortList();
            }
          }
          this.relativeOffset = relativeOffset;
          return list;
        };
        Parser.prototype.parseCoverage = function() {
          const startOffset = this.offset + this.relativeOffset;
          const format = this.parseUShort();
          const count = this.parseUShort();
          if (format === 1) {
            return {
              format: 1,
              glyphs: this.parseUShortList(count)
            };
          } else if (format === 2) {
            const ranges = new Array(count);
            for (let i = 0; i < count; i++) {
              ranges[i] = {
                start: this.parseUShort(),
                end: this.parseUShort(),
                index: this.parseUShort()
              };
            }
            return {
              format: 2,
              ranges
            };
          }
          throw new Error("0x" + startOffset.toString(16) + ": Coverage format must be 1 or 2.");
        };
        Parser.prototype.parseClassDef = function() {
          const startOffset = this.offset + this.relativeOffset;
          const format = this.parseUShort();
          if (format === 1) {
            return {
              format: 1,
              startGlyph: this.parseUShort(),
              classes: this.parseUShortList()
            };
          } else if (format === 2) {
            return {
              format: 2,
              ranges: this.parseRecordList({
                start: Parser.uShort,
                end: Parser.uShort,
                classId: Parser.uShort
              })
            };
          }
          console.warn(`0x${startOffset.toString(16)}: This font file uses an invalid ClassDef format of ${format}. It might be corrupted and should be reacquired if it doesn't display as intended.`);
          return {
            format
          };
        };
        Parser.list = function(count, itemCallback) {
          return function() {
            return this.parseList(count, itemCallback);
          };
        };
        Parser.list32 = function(count, itemCallback) {
          return function() {
            return this.parseList32(count, itemCallback);
          };
        };
        Parser.recordList = function(count, recordDescription) {
          return function() {
            return this.parseRecordList(count, recordDescription);
          };
        };
        Parser.recordList32 = function(count, recordDescription) {
          return function() {
            return this.parseRecordList32(count, recordDescription);
          };
        };
        Parser.pointer = function(description) {
          return function() {
            return this.parsePointer(description);
          };
        };
        Parser.pointer32 = function(description) {
          return function() {
            return this.parsePointer32(description);
          };
        };
        Parser.tag = Parser.prototype.parseTag;
        Parser.byte = Parser.prototype.parseByte;
        Parser.uShort = Parser.offset16 = Parser.prototype.parseUShort;
        Parser.uShortList = Parser.prototype.parseUShortList;
        Parser.uInt24 = Parser.prototype.parseUInt24;
        Parser.uLong = Parser.offset32 = Parser.prototype.parseULong;
        Parser.uLongList = Parser.prototype.parseULongList;
        Parser.fixed = Parser.prototype.parseFixed;
        Parser.f2Dot14 = Parser.prototype.parseF2Dot14;
        Parser.struct = Parser.prototype.parseStruct;
        Parser.coverage = Parser.prototype.parseCoverage;
        Parser.classDef = Parser.prototype.parseClassDef;
        var langSysTable = {
          reserved: Parser.uShort,
          reqFeatureIndex: Parser.uShort,
          featureIndexes: Parser.uShortList
        };
        Parser.prototype.parseScriptList = function() {
          return this.parsePointer(Parser.recordList({
            tag: Parser.tag,
            script: Parser.pointer({
              defaultLangSys: Parser.pointer(langSysTable),
              langSysRecords: Parser.recordList({
                tag: Parser.tag,
                langSys: Parser.pointer(langSysTable)
              })
            })
          })) || [];
        };
        Parser.prototype.parseFeatureList = function() {
          return this.parsePointer(Parser.recordList({
            tag: Parser.tag,
            feature: Parser.pointer({
              featureParams: Parser.offset16,
              lookupListIndexes: Parser.uShortList
            })
          })) || [];
        };
        Parser.prototype.parseLookupList = function(lookupTableParsers) {
          return this.parsePointer(Parser.list(Parser.pointer(function() {
            const lookupType = this.parseUShort();
            check_default.argument(1 <= lookupType && lookupType <= 9, "GPOS/GSUB lookup type " + lookupType + " unknown.");
            const lookupFlag = this.parseUShort();
            const useMarkFilteringSet = lookupFlag & 16;
            return {
              lookupType,
              lookupFlag,
              subtables: this.parseList(Parser.pointer(lookupTableParsers[lookupType])),
              markFilteringSet: useMarkFilteringSet ? this.parseUShort() : void 0
            };
          }))) || [];
        };
        Parser.prototype.parseFeatureVariationsList = function() {
          return this.parsePointer32(function() {
            const majorVersion = this.parseUShort();
            const minorVersion = this.parseUShort();
            check_default.argument(majorVersion === 1 && minorVersion < 1, "GPOS/GSUB feature variations table unknown.");
            const featureVariations = this.parseRecordList32({
              conditionSetOffset: Parser.offset32,
              featureTableSubstitutionOffset: Parser.offset32
            });
            return featureVariations;
          }) || [];
        };
        Parser.prototype.parseVariationStore = function() {
          const vsOffset = this.relativeOffset;
          const length = this.parseUShort();
          const variationStore = {
            itemVariationStore: this.parseItemVariationStore()
          };
          this.relativeOffset = vsOffset + length + 2;
          return variationStore;
        };
        Parser.prototype.parseItemVariationStore = function() {
          const itemStoreOffset = this.relativeOffset;
          const iVStore = {
            format: this.parseUShort(),
            variationRegions: [],
            itemVariationSubtables: []
          };
          const variationRegionListOffset = this.parseOffset32();
          const itemVariationDataCount = this.parseUShort();
          const itemVariationDataOffsets = this.parseULongList(itemVariationDataCount);
          this.relativeOffset = itemStoreOffset + variationRegionListOffset;
          iVStore.variationRegions = this.parseVariationRegionList();
          for (let i = 0; i < itemVariationDataCount; i++) {
            const subtableOffset = itemVariationDataOffsets[i];
            this.relativeOffset = itemStoreOffset + subtableOffset;
            iVStore.itemVariationSubtables.push(this.parseItemVariationSubtable());
          }
          return iVStore;
        };
        Parser.prototype.parseVariationRegionList = function() {
          const axisCount = this.parseUShort();
          const regionCount = this.parseUShort();
          return this.parseRecordList(regionCount, {
            regionAxes: Parser.recordList(axisCount, {
              startCoord: Parser.f2Dot14,
              peakCoord: Parser.f2Dot14,
              endCoord: Parser.f2Dot14
            })
          });
        };
        Parser.prototype.parseItemVariationSubtable = function() {
          const itemCount = this.parseUShort();
          const wordDeltaCount = this.parseUShort();
          const regionIndexes = this.parseUShortList();
          const regionIndexCount = regionIndexes.length;
          const subtable = {
            regionIndexes,
            deltaSets: itemCount && regionIndexCount ? this.parseDeltaSets(itemCount, wordDeltaCount, regionIndexCount) : []
          };
          return subtable;
        };
        Parser.prototype.parseDeltaSetIndexMap = function() {
          const format = this.parseByte();
          const entryFormat = this.parseByte();
          const map = [];
          let mapCount = 0;
          switch (format) {
            case 0:
              mapCount = this.parseUShort();
              break;
            case 1:
              mapCount = this.parseULong();
              break;
            default:
              console.error(`unsupported DeltaSetIndexMap format ${format}`);
          }
          if (!mapCount) return {
            format,
            entryFormat
          };
          const bitCount = (entryFormat & masks.INNER_INDEX_BIT_COUNT_MASK) + 1;
          const entrySize = ((entryFormat & masks.MAP_ENTRY_SIZE_MASK) >> 4) + 1;
          for (let n = 0; n < mapCount; n++) {
            let entry;
            if (entrySize === 1) {
              entry = this.parseByte();
            } else if (entrySize === 2) {
              entry = this.parseUShort();
            } else if (entrySize === 3) {
              entry = this.parseUInt24();
            } else if (entrySize === 4) {
              entry = this.parseULong();
            } else {
              throw new Error(`Invalid entry size of ${entrySize}`);
            }
            const outerIndex = entry >> bitCount;
            const innerIndex = entry & (1 << bitCount) - 1;
            map.push({ outerIndex, innerIndex });
          }
          return {
            format,
            entryFormat,
            map
          };
        };
        Parser.prototype.parseDeltaSets = function(itemCount, wordDeltaCount, regionIndexCount) {
          const deltas = Array.from({ length: itemCount }, () => []);
          const longFlag = wordDeltaCount & masks.LONG_WORDS;
          const wordCount = wordDeltaCount & masks.WORD_DELTA_COUNT_MASK;
          if (wordCount > regionIndexCount) {
            throw Error("wordCount must be less than or equal to regionIndexCount");
          }
          const wordParser = (longFlag ? this.parseLong : this.parseShort).bind(this);
          const restParser = (longFlag ? this.parseShort : this.parseChar).bind(this);
          for (let i = 0; i < itemCount; i++) {
            for (let j = 0; j < regionIndexCount; j++) {
              if (j < wordCount) {
                deltas[i].push(wordParser());
              } else {
                deltas[i].push(restParser());
              }
            }
          }
          return deltas;
        };
        Parser.prototype.parseTupleVariationStoreList = function(axisCount, flavor, glyphs) {
          const glyphCount = this.parseUShort();
          const flags = this.parseUShort();
          const offsetSizeIs32Bit = flags & 1;
          const glyphVariationDataArrayOffset = this.parseOffset32();
          const parseOffset = (offsetSizeIs32Bit ? this.parseULong : this.parseUShort).bind(this);
          const glyphVariations = {};
          let currentOffset = parseOffset();
          if (!offsetSizeIs32Bit) currentOffset *= 2;
          let nextOffset;
          for (let i = 0; i < glyphCount; i++) {
            nextOffset = parseOffset();
            if (!offsetSizeIs32Bit) nextOffset *= 2;
            const length = nextOffset - currentOffset;
            glyphVariations[i] = length ? this.parseTupleVariationStore(
              glyphVariationDataArrayOffset + currentOffset,
              axisCount,
              flavor,
              glyphs,
              i
            ) : void 0;
            currentOffset = nextOffset;
          }
          return glyphVariations;
        };
        Parser.prototype.parseTupleVariationStore = function(tableOffset, axisCount, flavor, glyphs, glyphIndex) {
          const relativeOffset = this.relativeOffset;
          this.relativeOffset = tableOffset;
          if (flavor === "cvar") {
            this.relativeOffset += 4;
          }
          const tupleVariationCount = this.parseUShort();
          const hasSharedPoints = !!(tupleVariationCount & masks.SHARED_POINT_NUMBERS);
          const count = tupleVariationCount & masks.COUNT_MASK;
          let dataOffset = this.parseOffset16();
          const headers = [];
          let sharedPoints = [];
          for (let h = 0; h < count; h++) {
            const headerData = this.parseTupleVariationHeader(axisCount, flavor);
            headers.push(headerData);
          }
          if (this.relativeOffset !== tableOffset + dataOffset) {
            console.warn(`Unexpected offset after parsing tuple variation headers! Expected ${tableOffset + dataOffset}, actually ${this.relativeOffset}`);
            this.relativeOffset = tableOffset + dataOffset;
          }
          if (hasSharedPoints) {
            sharedPoints = this.parsePackedPointNumbers();
          }
          let serializedDataOffset = this.relativeOffset;
          for (let h = 0; h < count; h++) {
            const header = headers[h];
            header.privatePoints = [];
            this.relativeOffset = serializedDataOffset;
            if (flavor === "cvar" && !header.peakTuple) {
              console.warn("An embedded peak tuple is required in TupleVariationHeaders for the cvar table.");
            }
            if (header.flags.privatePointNumbers) {
              header.privatePoints = this.parsePackedPointNumbers();
            }
            delete header.flags;
            const deltasOffset = this.offset;
            const deltasRelativeOffset = this.relativeOffset;
            const defineDeltas = (propertyName) => {
              let _deltas = void 0;
              let _deltasY = void 0;
              const parseDeltas = () => {
                let pointsCount = 0;
                if (flavor === "gvar") {
                  pointsCount = header.privatePoints.length || sharedPoints.length;
                  if (!pointsCount) {
                    const glyph = glyphs.get(glyphIndex);
                    glyph.path;
                    pointsCount = glyph.points.length;
                    pointsCount += 4;
                  }
                } else if (flavor === "cvar") {
                  pointsCount = glyphs.length;
                }
                this.offset = deltasOffset;
                this.relativeOffset = deltasRelativeOffset;
                _deltas = this.parsePackedDeltas(pointsCount);
                if (flavor === "gvar") {
                  _deltasY = this.parsePackedDeltas(pointsCount);
                }
              };
              return {
                configurable: true,
                get: function() {
                  if (_deltas === void 0) parseDeltas();
                  return propertyName === "deltasY" ? _deltasY : _deltas;
                },
                set: function(deltas) {
                  if (_deltas === void 0) parseDeltas();
                  if (propertyName === "deltasY") {
                    _deltasY = deltas;
                  } else {
                    _deltas = deltas;
                  }
                }
              };
            };
            Object.defineProperty(header, "deltas", defineDeltas.call(this, "deltas"));
            if (flavor === "gvar") {
              Object.defineProperty(header, "deltasY", defineDeltas.call(this, "deltasY"));
            }
            serializedDataOffset += header.variationDataSize;
            delete header.variationDataSize;
          }
          this.relativeOffset = relativeOffset;
          const result = {
            headers
          };
          result.sharedPoints = sharedPoints;
          return result;
        };
        Parser.prototype.parseTupleVariationHeader = function(axisCount, flavor) {
          const variationDataSize = this.parseUShort();
          const tupleIndex = this.parseUShort();
          const embeddedPeakTuple = !!(tupleIndex & masks.EMBEDDED_PEAK_TUPLE);
          const intermediateRegion = !!(tupleIndex & masks.INTERMEDIATE_REGION);
          const privatePointNumbers = !!(tupleIndex & masks.PRIVATE_POINT_NUMBERS);
          const sharedTupleRecordsIndex = embeddedPeakTuple ? void 0 : tupleIndex & masks.TUPLE_INDEX_MASK;
          const peakTuple = embeddedPeakTuple ? this.parseTupleRecords(1, axisCount)[0] : void 0;
          const intermediateStartTuple = intermediateRegion ? this.parseTupleRecords(1, axisCount)[0] : void 0;
          const intermediateEndTuple = intermediateRegion ? this.parseTupleRecords(1, axisCount)[0] : void 0;
          const result = {
            variationDataSize,
            peakTuple,
            intermediateStartTuple,
            intermediateEndTuple,
            flags: {
              embeddedPeakTuple,
              intermediateRegion,
              privatePointNumbers
            }
          };
          if (flavor === "gvar") {
            result.sharedTupleRecordsIndex = sharedTupleRecordsIndex;
          }
          return result;
        };
        Parser.prototype.parsePackedPointNumbers = function() {
          const countByte1 = this.parseByte();
          const points = [];
          let totalPointCount = countByte1;
          if (countByte1 >= 128) {
            const countByte2 = this.parseByte();
            totalPointCount = (countByte1 & masks.POINT_RUN_COUNT_MASK) << 8 | countByte2;
          }
          let lastPoint = 0;
          while (points.length < totalPointCount) {
            const controlByte = this.parseByte();
            const numbersAre16Bit = !!(controlByte & masks.POINTS_ARE_WORDS);
            let runCount = (controlByte & masks.POINT_RUN_COUNT_MASK) + 1;
            for (let i = 0; i < runCount && points.length < totalPointCount; i++) {
              let pointDelta;
              if (numbersAre16Bit) {
                pointDelta = this.parseUShort();
              } else {
                pointDelta = this.parseByte();
              }
              lastPoint = lastPoint + pointDelta;
              points.push(lastPoint);
            }
          }
          return points;
        };
        Parser.prototype.parsePackedDeltas = function(expectedCount) {
          const deltas = [];
          while (deltas.length < expectedCount) {
            const controlByte = this.parseByte();
            const zeroData = !!(controlByte & masks.DELTAS_ARE_ZERO);
            const deltaWords = !!(controlByte & masks.DELTAS_ARE_WORDS);
            const runCount = (controlByte & masks.DELTA_RUN_COUNT_MASK) + 1;
            for (let i = 0; i < runCount && deltas.length < expectedCount; i++) {
              if (zeroData) {
                deltas.push(0);
              } else if (deltaWords) {
                deltas.push(this.parseShort());
              } else {
                deltas.push(this.parseChar());
              }
            }
          }
          return deltas;
        };
        var parse_default = {
          getByte,
          getCard8: getByte,
          getUShort,
          getCard16: getUShort,
          getShort,
          getUInt24,
          getULong,
          getFixed,
          getTag,
          getOffset,
          getBytes,
          bytesToString,
          Parser
        };
        var nameTableNames = [
          "copyright",
          // 0
          "fontFamily",
          // 1
          "fontSubfamily",
          // 2
          "uniqueID",
          // 3
          "fullName",
          // 4
          "version",
          // 5
          "postScriptName",
          // 6
          "trademark",
          // 7
          "manufacturer",
          // 8
          "designer",
          // 9
          "description",
          // 10
          "manufacturerURL",
          // 11
          "designerURL",
          // 12
          "license",
          // 13
          "licenseURL",
          // 14
          "reserved",
          // 15
          "preferredFamily",
          // 16
          "preferredSubfamily",
          // 17
          "compatibleFullName",
          // 18
          "sampleText",
          // 19
          "postScriptFindFontName",
          // 20
          "wwsFamily",
          // 21
          "wwsSubfamily"
          // 22
        ];
        var macLanguages = {
          0: "en",
          1: "fr",
          2: "de",
          3: "it",
          4: "nl",
          5: "sv",
          6: "es",
          7: "da",
          8: "pt",
          9: "no",
          10: "he",
          11: "ja",
          12: "ar",
          13: "fi",
          14: "el",
          15: "is",
          16: "mt",
          17: "tr",
          18: "hr",
          19: "zh-Hant",
          20: "ur",
          21: "hi",
          22: "th",
          23: "ko",
          24: "lt",
          25: "pl",
          26: "hu",
          27: "es",
          28: "lv",
          29: "se",
          30: "fo",
          31: "fa",
          32: "ru",
          33: "zh",
          34: "nl-BE",
          35: "ga",
          36: "sq",
          37: "ro",
          38: "cz",
          39: "sk",
          40: "si",
          41: "yi",
          42: "sr",
          43: "mk",
          44: "bg",
          45: "uk",
          46: "be",
          47: "uz",
          48: "kk",
          49: "az-Cyrl",
          50: "az-Arab",
          51: "hy",
          52: "ka",
          53: "mo",
          54: "ky",
          55: "tg",
          56: "tk",
          57: "mn-CN",
          58: "mn",
          59: "ps",
          60: "ks",
          61: "ku",
          62: "sd",
          63: "bo",
          64: "ne",
          65: "sa",
          66: "mr",
          67: "bn",
          68: "as",
          69: "gu",
          70: "pa",
          71: "or",
          72: "ml",
          73: "kn",
          74: "ta",
          75: "te",
          76: "si",
          77: "my",
          78: "km",
          79: "lo",
          80: "vi",
          81: "id",
          82: "tl",
          83: "ms",
          84: "ms-Arab",
          85: "am",
          86: "ti",
          87: "om",
          88: "so",
          89: "sw",
          90: "rw",
          91: "rn",
          92: "ny",
          93: "mg",
          94: "eo",
          128: "cy",
          129: "eu",
          130: "ca",
          131: "la",
          132: "qu",
          133: "gn",
          134: "ay",
          135: "tt",
          136: "ug",
          137: "dz",
          138: "jv",
          139: "su",
          140: "gl",
          141: "af",
          142: "br",
          143: "iu",
          144: "gd",
          145: "gv",
          146: "ga",
          147: "to",
          148: "el-polyton",
          149: "kl",
          150: "az",
          151: "nn"
        };
        var macLanguageToScript = {
          0: 0,
          // langEnglish → smRoman
          1: 0,
          // langFrench → smRoman
          2: 0,
          // langGerman → smRoman
          3: 0,
          // langItalian → smRoman
          4: 0,
          // langDutch → smRoman
          5: 0,
          // langSwedish → smRoman
          6: 0,
          // langSpanish → smRoman
          7: 0,
          // langDanish → smRoman
          8: 0,
          // langPortuguese → smRoman
          9: 0,
          // langNorwegian → smRoman
          10: 5,
          // langHebrew → smHebrew
          11: 1,
          // langJapanese → smJapanese
          12: 4,
          // langArabic → smArabic
          13: 0,
          // langFinnish → smRoman
          14: 6,
          // langGreek → smGreek
          15: 0,
          // langIcelandic → smRoman (modified)
          16: 0,
          // langMaltese → smRoman
          17: 0,
          // langTurkish → smRoman (modified)
          18: 0,
          // langCroatian → smRoman (modified)
          19: 2,
          // langTradChinese → smTradChinese
          20: 4,
          // langUrdu → smArabic
          21: 9,
          // langHindi → smDevanagari
          22: 21,
          // langThai → smThai
          23: 3,
          // langKorean → smKorean
          24: 29,
          // langLithuanian → smCentralEuroRoman
          25: 29,
          // langPolish → smCentralEuroRoman
          26: 29,
          // langHungarian → smCentralEuroRoman
          27: 29,
          // langEstonian → smCentralEuroRoman
          28: 29,
          // langLatvian → smCentralEuroRoman
          29: 0,
          // langSami → smRoman
          30: 0,
          // langFaroese → smRoman (modified)
          31: 4,
          // langFarsi → smArabic (modified)
          32: 7,
          // langRussian → smCyrillic
          33: 25,
          // langSimpChinese → smSimpChinese
          34: 0,
          // langFlemish → smRoman
          35: 0,
          // langIrishGaelic → smRoman (modified)
          36: 0,
          // langAlbanian → smRoman
          37: 0,
          // langRomanian → smRoman (modified)
          38: 29,
          // langCzech → smCentralEuroRoman
          39: 29,
          // langSlovak → smCentralEuroRoman
          40: 0,
          // langSlovenian → smRoman (modified)
          41: 5,
          // langYiddish → smHebrew
          42: 7,
          // langSerbian → smCyrillic
          43: 7,
          // langMacedonian → smCyrillic
          44: 7,
          // langBulgarian → smCyrillic
          45: 7,
          // langUkrainian → smCyrillic (modified)
          46: 7,
          // langByelorussian → smCyrillic
          47: 7,
          // langUzbek → smCyrillic
          48: 7,
          // langKazakh → smCyrillic
          49: 7,
          // langAzerbaijani → smCyrillic
          50: 4,
          // langAzerbaijanAr → smArabic
          51: 24,
          // langArmenian → smArmenian
          52: 23,
          // langGeorgian → smGeorgian
          53: 7,
          // langMoldavian → smCyrillic
          54: 7,
          // langKirghiz → smCyrillic
          55: 7,
          // langTajiki → smCyrillic
          56: 7,
          // langTurkmen → smCyrillic
          57: 27,
          // langMongolian → smMongolian
          58: 7,
          // langMongolianCyr → smCyrillic
          59: 4,
          // langPashto → smArabic
          60: 4,
          // langKurdish → smArabic
          61: 4,
          // langKashmiri → smArabic
          62: 4,
          // langSindhi → smArabic
          63: 26,
          // langTibetan → smTibetan
          64: 9,
          // langNepali → smDevanagari
          65: 9,
          // langSanskrit → smDevanagari
          66: 9,
          // langMarathi → smDevanagari
          67: 13,
          // langBengali → smBengali
          68: 13,
          // langAssamese → smBengali
          69: 11,
          // langGujarati → smGujarati
          70: 10,
          // langPunjabi → smGurmukhi
          71: 12,
          // langOriya → smOriya
          72: 17,
          // langMalayalam → smMalayalam
          73: 16,
          // langKannada → smKannada
          74: 14,
          // langTamil → smTamil
          75: 15,
          // langTelugu → smTelugu
          76: 18,
          // langSinhalese → smSinhalese
          77: 19,
          // langBurmese → smBurmese
          78: 20,
          // langKhmer → smKhmer
          79: 22,
          // langLao → smLao
          80: 30,
          // langVietnamese → smVietnamese
          81: 0,
          // langIndonesian → smRoman
          82: 0,
          // langTagalog → smRoman
          83: 0,
          // langMalayRoman → smRoman
          84: 4,
          // langMalayArabic → smArabic
          85: 28,
          // langAmharic → smEthiopic
          86: 28,
          // langTigrinya → smEthiopic
          87: 28,
          // langOromo → smEthiopic
          88: 0,
          // langSomali → smRoman
          89: 0,
          // langSwahili → smRoman
          90: 0,
          // langKinyarwanda → smRoman
          91: 0,
          // langRundi → smRoman
          92: 0,
          // langNyanja → smRoman
          93: 0,
          // langMalagasy → smRoman
          94: 0,
          // langEsperanto → smRoman
          128: 0,
          // langWelsh → smRoman (modified)
          129: 0,
          // langBasque → smRoman
          130: 0,
          // langCatalan → smRoman
          131: 0,
          // langLatin → smRoman
          132: 0,
          // langQuechua → smRoman
          133: 0,
          // langGuarani → smRoman
          134: 0,
          // langAymara → smRoman
          135: 7,
          // langTatar → smCyrillic
          136: 4,
          // langUighur → smArabic
          137: 26,
          // langDzongkha → smTibetan
          138: 0,
          // langJavaneseRom → smRoman
          139: 0,
          // langSundaneseRom → smRoman
          140: 0,
          // langGalician → smRoman
          141: 0,
          // langAfrikaans → smRoman
          142: 0,
          // langBreton → smRoman (modified)
          143: 28,
          // langInuktitut → smEthiopic (modified)
          144: 0,
          // langScottishGaelic → smRoman (modified)
          145: 0,
          // langManxGaelic → smRoman (modified)
          146: 0,
          // langIrishGaelicScript → smRoman (modified)
          147: 0,
          // langTongan → smRoman
          148: 6,
          // langGreekAncient → smRoman
          149: 0,
          // langGreenlandic → smRoman
          150: 0,
          // langAzerbaijanRoman → smRoman
          151: 0
          // langNynorsk → smRoman
        };
        var windowsLanguages = {
          1078: "af",
          1052: "sq",
          1156: "gsw",
          1118: "am",
          5121: "ar-DZ",
          15361: "ar-BH",
          3073: "ar",
          2049: "ar-IQ",
          11265: "ar-JO",
          13313: "ar-KW",
          12289: "ar-LB",
          4097: "ar-LY",
          6145: "ary",
          8193: "ar-OM",
          16385: "ar-QA",
          1025: "ar-SA",
          10241: "ar-SY",
          7169: "aeb",
          14337: "ar-AE",
          9217: "ar-YE",
          1067: "hy",
          1101: "as",
          2092: "az-Cyrl",
          1068: "az",
          1133: "ba",
          1069: "eu",
          1059: "be",
          2117: "bn",
          1093: "bn-IN",
          8218: "bs-Cyrl",
          5146: "bs",
          1150: "br",
          1026: "bg",
          1027: "ca",
          3076: "zh-HK",
          5124: "zh-MO",
          2052: "zh",
          4100: "zh-SG",
          1028: "zh-TW",
          1155: "co",
          1050: "hr",
          4122: "hr-BA",
          1029: "cs",
          1030: "da",
          1164: "prs",
          1125: "dv",
          2067: "nl-BE",
          1043: "nl",
          3081: "en-AU",
          10249: "en-BZ",
          4105: "en-CA",
          9225: "en-029",
          16393: "en-IN",
          6153: "en-IE",
          8201: "en-JM",
          17417: "en-MY",
          5129: "en-NZ",
          13321: "en-PH",
          18441: "en-SG",
          7177: "en-ZA",
          11273: "en-TT",
          2057: "en-GB",
          1033: "en",
          12297: "en-ZW",
          1061: "et",
          1080: "fo",
          1124: "fil",
          1035: "fi",
          2060: "fr-BE",
          3084: "fr-CA",
          1036: "fr",
          5132: "fr-LU",
          6156: "fr-MC",
          4108: "fr-CH",
          1122: "fy",
          1110: "gl",
          1079: "ka",
          3079: "de-AT",
          1031: "de",
          5127: "de-LI",
          4103: "de-LU",
          2055: "de-CH",
          1032: "el",
          1135: "kl",
          1095: "gu",
          1128: "ha",
          1037: "he",
          1081: "hi",
          1038: "hu",
          1039: "is",
          1136: "ig",
          1057: "id",
          1117: "iu",
          2141: "iu-Latn",
          2108: "ga",
          1076: "xh",
          1077: "zu",
          1040: "it",
          2064: "it-CH",
          1041: "ja",
          1099: "kn",
          1087: "kk",
          1107: "km",
          1158: "quc",
          1159: "rw",
          1089: "sw",
          1111: "kok",
          1042: "ko",
          1088: "ky",
          1108: "lo",
          1062: "lv",
          1063: "lt",
          2094: "dsb",
          1134: "lb",
          1071: "mk",
          2110: "ms-BN",
          1086: "ms",
          1100: "ml",
          1082: "mt",
          1153: "mi",
          1146: "arn",
          1102: "mr",
          1148: "moh",
          1104: "mn",
          2128: "mn-CN",
          1121: "ne",
          1044: "nb",
          2068: "nn",
          1154: "oc",
          1096: "or",
          1123: "ps",
          1045: "pl",
          1046: "pt",
          2070: "pt-PT",
          1094: "pa",
          1131: "qu-BO",
          2155: "qu-EC",
          3179: "qu",
          1048: "ro",
          1047: "rm",
          1049: "ru",
          9275: "smn",
          4155: "smj-NO",
          5179: "smj",
          3131: "se-FI",
          1083: "se",
          2107: "se-SE",
          8251: "sms",
          6203: "sma-NO",
          7227: "sms",
          1103: "sa",
          7194: "sr-Cyrl-BA",
          3098: "sr",
          6170: "sr-Latn-BA",
          2074: "sr-Latn",
          1132: "nso",
          1074: "tn",
          1115: "si",
          1051: "sk",
          1060: "sl",
          11274: "es-AR",
          16394: "es-BO",
          13322: "es-CL",
          9226: "es-CO",
          5130: "es-CR",
          7178: "es-DO",
          12298: "es-EC",
          17418: "es-SV",
          4106: "es-GT",
          18442: "es-HN",
          2058: "es-MX",
          19466: "es-NI",
          6154: "es-PA",
          15370: "es-PY",
          10250: "es-PE",
          20490: "es-PR",
          // Microsoft has defined two different language codes for
          // “Spanish with modern sorting” and “Spanish with traditional
          // sorting”. This makes sense for collation APIs, and it would be
          // possible to express this in BCP 47 language tags via Unicode
          // extensions (eg., es-u-co-trad is Spanish with traditional
          // sorting). However, for storing names in fonts, the distinction
          // does not make sense, so we give “es” in both cases.
          3082: "es",
          1034: "es",
          21514: "es-US",
          14346: "es-UY",
          8202: "es-VE",
          2077: "sv-FI",
          1053: "sv",
          1114: "syr",
          1064: "tg",
          2143: "tzm",
          1097: "ta",
          1092: "tt",
          1098: "te",
          1054: "th",
          1105: "bo",
          1055: "tr",
          1090: "tk",
          1152: "ug",
          1058: "uk",
          1070: "hsb",
          1056: "ur",
          2115: "uz-Cyrl",
          1091: "uz",
          1066: "vi",
          1106: "cy",
          1160: "wo",
          1157: "sah",
          1144: "ii",
          1130: "yo"
        };
        function getLanguageCode(platformID, languageID, ltag) {
          switch (platformID) {
            case 0:
              if (languageID === 65535) {
                return "und";
              } else if (ltag) {
                return ltag[languageID];
              }
              break;
            case 1:
              return macLanguages[languageID];
            case 3:
              return windowsLanguages[languageID];
          }
          return void 0;
        }
        var utf16 = "utf-16";
        var macScriptEncodings = {
          0: "macintosh",
          // smRoman
          1: "x-mac-japanese",
          // smJapanese
          2: "x-mac-chinesetrad",
          // smTradChinese
          3: "x-mac-korean",
          // smKorean
          6: "x-mac-greek",
          // smGreek
          7: "x-mac-cyrillic",
          // smCyrillic
          9: "x-mac-devanagai",
          // smDevanagari
          10: "x-mac-gurmukhi",
          // smGurmukhi
          11: "x-mac-gujarati",
          // smGujarati
          12: "x-mac-oriya",
          // smOriya
          13: "x-mac-bengali",
          // smBengali
          14: "x-mac-tamil",
          // smTamil
          15: "x-mac-telugu",
          // smTelugu
          16: "x-mac-kannada",
          // smKannada
          17: "x-mac-malayalam",
          // smMalayalam
          18: "x-mac-sinhalese",
          // smSinhalese
          19: "x-mac-burmese",
          // smBurmese
          20: "x-mac-khmer",
          // smKhmer
          21: "x-mac-thai",
          // smThai
          22: "x-mac-lao",
          // smLao
          23: "x-mac-georgian",
          // smGeorgian
          24: "x-mac-armenian",
          // smArmenian
          25: "x-mac-chinesesimp",
          // smSimpChinese
          26: "x-mac-tibetan",
          // smTibetan
          27: "x-mac-mongolian",
          // smMongolian
          28: "x-mac-ethiopic",
          // smEthiopic
          29: "x-mac-ce",
          // smCentralEuroRoman
          30: "x-mac-vietnamese",
          // smVietnamese
          31: "x-mac-extarabic"
          // smExtArabic
        };
        var macLanguageEncodings = {
          15: "x-mac-icelandic",
          // langIcelandic
          17: "x-mac-turkish",
          // langTurkish
          18: "x-mac-croatian",
          // langCroatian
          24: "x-mac-ce",
          // langLithuanian
          25: "x-mac-ce",
          // langPolish
          26: "x-mac-ce",
          // langHungarian
          27: "x-mac-ce",
          // langEstonian
          28: "x-mac-ce",
          // langLatvian
          30: "x-mac-icelandic",
          // langFaroese
          37: "x-mac-romanian",
          // langRomanian
          38: "x-mac-ce",
          // langCzech
          39: "x-mac-ce",
          // langSlovak
          40: "x-mac-ce",
          // langSlovenian
          143: "x-mac-inuit",
          // langInuktitut
          146: "x-mac-gaelic"
          // langIrishGaelicScript
        };
        function getEncoding(platformID, encodingID, languageID) {
          switch (platformID) {
            case 0:
              return utf16;
            case 1:
              return macLanguageEncodings[languageID] || macScriptEncodings[encodingID];
            case 3:
              if (encodingID === 1 || encodingID === 10) {
                return utf16;
              }
              break;
          }
          return void 0;
        }
        var platforms = {
          0: "unicode",
          1: "macintosh",
          2: "reserved",
          3: "windows"
        };
        function getPlatform(platformID) {
          return platforms[platformID];
        }
        function parseNameTable(data2, start, ltag) {
          const name = {};
          const p = new parse_default.Parser(data2, start);
          const format = p.parseUShort();
          const count = p.parseUShort();
          const stringOffset = p.offset + p.parseUShort();
          for (let i = 0; i < count; i++) {
            const platformID = p.parseUShort();
            const encodingID = p.parseUShort();
            const languageID = p.parseUShort();
            const nameID = p.parseUShort();
            const property = nameTableNames[nameID] || nameID;
            const byteLength = p.parseUShort();
            const offset = p.parseUShort();
            const language = getLanguageCode(platformID, languageID, ltag);
            const encoding = getEncoding(platformID, encodingID, languageID);
            const platformName = getPlatform(platformID);
            if (encoding !== void 0 && language !== void 0 && platformName !== void 0) {
              let text;
              if (encoding === utf16) {
                text = decode.UTF16(data2, stringOffset + offset, byteLength);
              } else {
                text = decode.MACSTRING(data2, stringOffset + offset, byteLength, encoding);
              }
              if (text) {
                let platform = name[platformName];
                if (platform === void 0) {
                  platform = name[platformName] = {};
                }
                let translations = platform[property];
                if (translations === void 0) {
                  translations = platform[property] = {};
                }
                translations[language] = text;
              }
            }
          }
          if (format === 1) {
            p.parseUShort();
          }
          return name;
        }
        function reverseDict(dict) {
          const result = {};
          for (let key in dict) {
            result[dict[key]] = parseInt(key);
          }
          return result;
        }
        function makeNameRecord(platformID, encodingID, languageID, nameID, length, offset) {
          return new table_default.Record("NameRecord", [
            { name: "platformID", type: "USHORT", value: platformID },
            { name: "encodingID", type: "USHORT", value: encodingID },
            { name: "languageID", type: "USHORT", value: languageID },
            { name: "nameID", type: "USHORT", value: nameID },
            { name: "length", type: "USHORT", value: length },
            { name: "offset", type: "USHORT", value: offset }
          ]);
        }
        function findSubArray(needle, haystack) {
          const needleLength = needle.length;
          const limit = haystack.length - needleLength + 1;
          loop:
            for (let pos = 0; pos < limit; pos++) {
              for (; pos < limit; pos++) {
                for (let k = 0; k < needleLength; k++) {
                  if (haystack[pos + k] !== needle[k]) {
                    continue loop;
                  }
                }
                return pos;
              }
            }
          return -1;
        }
        function addStringToPool(s, pool) {
          let offset = findSubArray(s, pool);
          if (offset < 0) {
            offset = pool.length;
            let i = 0;
            const len = s.length;
            for (; i < len; ++i) {
              pool.push(s[i]);
            }
          }
          return offset;
        }
        function makeNameTable(names, ltag) {
          const platformNameIds = reverseDict(platforms);
          const macLanguageIds = reverseDict(macLanguages);
          const windowsLanguageIds = reverseDict(windowsLanguages);
          const nameRecords = [];
          const stringPool = [];
          for (let platform in names) {
            let nameID;
            const nameIDs = [];
            const namesWithNumericKeys = {};
            const nameTableIds = reverseDict(nameTableNames);
            const platformID = platformNameIds[platform];
            for (let key in names[platform]) {
              let id = nameTableIds[key];
              if (id === void 0) {
                id = key;
              }
              nameID = parseInt(id);
              if (isNaN(nameID)) {
                throw new Error('Name table entry "' + key + '" does not exist, see nameTableNames for complete list.');
              }
              namesWithNumericKeys[nameID] = names[platform][key];
              nameIDs.push(nameID);
            }
            for (let i = 0; i < nameIDs.length; i++) {
              nameID = nameIDs[i];
              const translations = namesWithNumericKeys[nameID];
              for (let lang in translations) {
                const text = translations[lang];
                if (platformID === 1 || platformID === 0) {
                  let macLanguage = macLanguageIds[lang];
                  let macScript = macLanguageToScript[macLanguage];
                  const macEncoding = getEncoding(platformID, macScript, macLanguage);
                  let macName = encode.MACSTRING(text, macEncoding);
                  if (platformID === 0) {
                    macLanguage = ltag.indexOf(lang);
                    if (macLanguage < 0) {
                      macLanguage = ltag.length;
                      ltag.push(lang);
                    }
                    macScript = 4;
                    macName = encode.UTF16(text);
                  }
                  if (macName !== void 0) {
                    const macNameOffset = addStringToPool(macName, stringPool);
                    nameRecords.push(makeNameRecord(
                      platformID,
                      macScript,
                      macLanguage,
                      nameID,
                      macName.length,
                      macNameOffset
                    ));
                  }
                }
                if (platformID === 3) {
                  const winLanguage = windowsLanguageIds[lang];
                  if (winLanguage !== void 0) {
                    const winName = encode.UTF16(text);
                    const winNameOffset = addStringToPool(winName, stringPool);
                    nameRecords.push(makeNameRecord(
                      3,
                      1,
                      winLanguage,
                      nameID,
                      winName.length,
                      winNameOffset
                    ));
                  }
                }
              }
            }
          }
          nameRecords.sort(function(a, b) {
            return a.platformID - b.platformID || a.encodingID - b.encodingID || a.languageID - b.languageID || a.nameID - b.nameID;
          });
          const t = new table_default.Table("name", [
            { name: "format", type: "USHORT", value: 0 },
            { name: "count", type: "USHORT", value: nameRecords.length },
            { name: "stringOffset", type: "USHORT", value: 6 + nameRecords.length * 12 }
          ]);
          for (let r = 0; r < nameRecords.length; r++) {
            t.fields.push({ name: "record_" + r, type: "RECORD", value: nameRecords[r] });
          }
          t.fields.push({ name: "strings", type: "LITERAL", value: stringPool });
          return t;
        }
        function getNameByID(names, nameID, allowedStandardIDs = []) {
          if (nameID < 256 && nameID in nameTableNames) {
            if (allowedStandardIDs.length && !allowedStandardIDs.includes(parseInt(nameID))) {
              return void 0;
            }
            nameID = nameTableNames[nameID];
          }
          for (let platform in names) {
            for (let nameKey in names[platform]) {
              if (nameKey === nameID || parseInt(nameKey) === nameID) {
                return names[platform][nameKey];
              }
            }
          }
          return void 0;
        }
        var name_default = { parse: parseNameTable, make: makeNameTable, getNameByID };
        function parseCmapTableFormat0(cmap, p, platformID, encodingID) {
          cmap.length = p.parseUShort();
          cmap.language = p.parseUShort() - 1;
          const indexMap = p.parseByteList(cmap.length);
          const glyphIndexMap = Object.assign({}, indexMap);
          const encoding = getEncoding(platformID, encodingID, cmap.language);
          const decodingTable = eightBitMacEncodings[encoding];
          for (let i = 0; i < decodingTable.length; i++) {
            glyphIndexMap[decodingTable.charCodeAt(i)] = indexMap[128 + i];
          }
          cmap.glyphIndexMap = glyphIndexMap;
        }
        function parseCmapTableFormat12or13(cmap, p, format) {
          p.parseUShort();
          cmap.length = p.parseULong();
          cmap.language = p.parseULong();
          let groupCount;
          cmap.groupCount = groupCount = p.parseULong();
          cmap.glyphIndexMap = {};
          for (let i = 0; i < groupCount; i += 1) {
            const startCharCode = p.parseULong();
            const endCharCode = p.parseULong();
            let startGlyphId = p.parseULong();
            for (let c = startCharCode; c <= endCharCode; c += 1) {
              cmap.glyphIndexMap[c] = startGlyphId;
              if (format === 12) {
                startGlyphId++;
              }
            }
          }
        }
        function parseCmapTableFormat4(cmap, p, data2, start, offset) {
          cmap.length = p.parseUShort();
          cmap.language = p.parseUShort();
          let segCount;
          cmap.segCount = segCount = p.parseUShort() >> 1;
          p.skip("uShort", 3);
          cmap.glyphIndexMap = {};
          const endCountParser = new parse_default.Parser(data2, start + offset + 14);
          const startCountParser = new parse_default.Parser(data2, start + offset + 16 + segCount * 2);
          const idDeltaParser = new parse_default.Parser(data2, start + offset + 16 + segCount * 4);
          const idRangeOffsetParser = new parse_default.Parser(data2, start + offset + 16 + segCount * 6);
          let glyphIndexOffset = start + offset + 16 + segCount * 8;
          for (let i = 0; i < segCount - 1; i += 1) {
            let glyphIndex;
            const endCount = endCountParser.parseUShort();
            const startCount = startCountParser.parseUShort();
            const idDelta = idDeltaParser.parseShort();
            const idRangeOffset = idRangeOffsetParser.parseUShort();
            for (let c = startCount; c <= endCount; c += 1) {
              if (idRangeOffset !== 0) {
                glyphIndexOffset = idRangeOffsetParser.offset + idRangeOffsetParser.relativeOffset - 2;
                glyphIndexOffset += idRangeOffset;
                glyphIndexOffset += (c - startCount) * 2;
                glyphIndex = parse_default.getUShort(data2, glyphIndexOffset);
                if (glyphIndex !== 0) {
                  glyphIndex = glyphIndex + idDelta & 65535;
                }
              } else {
                glyphIndex = c + idDelta & 65535;
              }
              cmap.glyphIndexMap[c] = glyphIndex;
            }
          }
        }
        function parseCmapTableFormat14(cmap, p) {
          const varSelectorList = {};
          p.skip("uLong");
          const numVarSelectorRecords = p.parseULong();
          for (let i = 0; i < numVarSelectorRecords; i += 1) {
            const varSelector = p.parseUInt24();
            const varSelectorRecord = {
              varSelector
            };
            const defaultUVSOffset = p.parseOffset32();
            const nonDefaultUVSOffset = p.parseOffset32();
            const currentOffset = p.relativeOffset;
            if (defaultUVSOffset) {
              p.relativeOffset = defaultUVSOffset;
              varSelectorRecord.defaultUVS = p.parseStruct({
                ranges: function() {
                  return p.parseRecordList32({
                    startUnicodeValue: p.parseUInt24,
                    additionalCount: p.parseByte
                  });
                }
              });
            }
            if (nonDefaultUVSOffset) {
              p.relativeOffset = nonDefaultUVSOffset;
              varSelectorRecord.nonDefaultUVS = p.parseStruct({
                uvsMappings: function() {
                  const map = {};
                  const list = p.parseRecordList32({
                    unicodeValue: p.parseUInt24,
                    glyphID: p.parseUShort
                  });
                  for (let i2 = 0; i2 < list.length; i2 += 1) {
                    map[list[i2].unicodeValue] = list[i2];
                  }
                  return map;
                }
              });
            }
            varSelectorList[varSelector] = varSelectorRecord;
            p.relativeOffset = currentOffset;
          }
          cmap.varSelectorList = varSelectorList;
        }
        function parseCmapTable(data2, start) {
          const cmap = {};
          cmap.version = parse_default.getUShort(data2, start);
          check_default.argument(cmap.version === 0, "cmap table version should be 0.");
          cmap.numTables = parse_default.getUShort(data2, start + 2);
          let format14Parser = null;
          let format14offset = -1;
          let offset = -1;
          let platformId = null;
          let encodingId = null;
          const platform0Encodings = [0, 1, 2, 3, 4, 6];
          const platform3Encodings = [0, 1, 10];
          for (let i = cmap.numTables - 1; i >= 0; i -= 1) {
            platformId = parse_default.getUShort(data2, start + 4 + i * 8);
            encodingId = parse_default.getUShort(data2, start + 4 + i * 8 + 2);
            if (platformId === 3 && platform3Encodings.includes(encodingId) || platformId === 0 && platform0Encodings.includes(encodingId) || platformId === 1 && encodingId === 0) {
              if (offset > 0) continue;
              offset = parse_default.getULong(data2, start + 4 + i * 8 + 4);
              if (format14Parser) {
                break;
              }
            } else if (platformId === 0 && encodingId === 5) {
              format14offset = parse_default.getULong(data2, start + 4 + i * 8 + 4);
              format14Parser = new parse_default.Parser(data2, start + format14offset);
              if (format14Parser.parseUShort() !== 14) {
                format14offset = -1;
                format14Parser = null;
              } else if (offset > 0) {
                break;
              }
            }
          }
          if (offset === -1) {
            throw new Error("No valid cmap sub-tables found.");
          }
          const p = new parse_default.Parser(data2, start + offset);
          cmap.format = p.parseUShort();
          if (cmap.format === 0) {
            parseCmapTableFormat0(cmap, p, platformId, encodingId);
          } else if (cmap.format === 12 || cmap.format === 13) {
            parseCmapTableFormat12or13(cmap, p, cmap.format);
          } else if (cmap.format === 4) {
            parseCmapTableFormat4(cmap, p, data2, start, offset);
          } else {
            throw new Error(
              "Only format 0 (platformId 1, encodingId 0), 4, 12 and 14 cmap tables are supported (found format " + cmap.format + ", platformId " + platformId + ", encodingId " + encodingId + ")."
            );
          }
          if (format14Parser) {
            parseCmapTableFormat14(cmap, format14Parser);
          }
          return cmap;
        }
        function addSegment(t, code, glyphIndex) {
          t.segments.push({
            end: code,
            start: code,
            delta: -(code - glyphIndex),
            offset: 0,
            glyphIndex
          });
        }
        function addTerminatorSegment(t) {
          t.segments.push({
            end: 65535,
            start: 65535,
            delta: 1,
            offset: 0
          });
        }
        function mergeSegments(segments) {
          if (segments.length === 0) return segments;
          const merged = [segments[0]];
          for (let i = 1; i < segments.length; i++) {
            const prev = merged[merged.length - 1];
            const curr = segments[i];
            if (prev.end + 1 === curr.start && prev.delta === curr.delta && curr.end !== 65535) {
              prev.end = curr.end;
            } else {
              merged.push(curr);
            }
          }
          return merged;
        }
        function makeCmapTable(glyphs) {
          let isPlan0Only = true;
          let i;
          for (i = glyphs.length - 1; i > 0; i -= 1) {
            const g = glyphs.get(i);
            if (g.unicode > 65535) {
              isPlan0Only = false;
              break;
            }
          }
          let cmapTable = [
            { name: "version", type: "USHORT", value: 0 },
            { name: "numTables", type: "USHORT", value: isPlan0Only ? 1 : 2 },
            // CMAP 4 header
            { name: "platformID", type: "USHORT", value: 3 },
            { name: "encodingID", type: "USHORT", value: 1 },
            { name: "offset", type: "ULONG", value: isPlan0Only ? 12 : 12 + 8 }
          ];
          if (!isPlan0Only)
            cmapTable.push(...[
              // CMAP 12 header
              { name: "cmap12PlatformID", type: "USHORT", value: 3 },
              // We encode only for PlatformID = 3 (Windows) because it is supported everywhere
              { name: "cmap12EncodingID", type: "USHORT", value: 10 },
              { name: "cmap12Offset", type: "ULONG", value: 0 }
            ]);
          cmapTable.push(...[
            // CMAP 4 Subtable
            { name: "format", type: "USHORT", value: 4 },
            { name: "cmap4Length", type: "USHORT", value: 0 },
            { name: "language", type: "USHORT", value: 0 },
            { name: "segCountX2", type: "USHORT", value: 0 },
            { name: "searchRange", type: "USHORT", value: 0 },
            { name: "entrySelector", type: "USHORT", value: 0 },
            { name: "rangeShift", type: "USHORT", value: 0 }
          ]);
          const t = new table_default.Table("cmap", cmapTable);
          t.segments = [];
          for (i = 0; i < glyphs.length; i += 1) {
            const glyph = glyphs.get(i);
            for (let j = 0; j < glyph.unicodes.length; j += 1) {
              addSegment(t, glyph.unicodes[j], i);
            }
          }
          t.segments.sort(function(a, b) {
            return a.start - b.start;
          });
          t.segments = mergeSegments(t.segments);
          addTerminatorSegment(t);
          const segCount = t.segments.length;
          let segCountToRemove = 0;
          let endCounts = [];
          let startCounts = [];
          let idDeltas = [];
          let idRangeOffsets = [];
          let glyphIds = [];
          let cmap12Groups = [];
          for (i = 0; i < segCount; i += 1) {
            const segment = t.segments[i];
            if (segment.end <= 65535 && segment.start <= 65535) {
              endCounts.push({ name: "end_" + i, type: "USHORT", value: segment.end });
              startCounts.push({ name: "start_" + i, type: "USHORT", value: segment.start });
              idDeltas.push({ name: "idDelta_" + i, type: "SHORT", value: segment.delta });
              idRangeOffsets.push({ name: "idRangeOffset_" + i, type: "USHORT", value: segment.offset });
              if (segment.glyphId !== void 0) {
                glyphIds.push({ name: "glyph_" + i, type: "USHORT", value: segment.glyphId });
              }
            } else {
              segCountToRemove += 1;
            }
            if (!isPlan0Only && segment.glyphIndex !== void 0) {
              cmap12Groups.push({ name: "cmap12Start_" + i, type: "ULONG", value: segment.start });
              cmap12Groups.push({ name: "cmap12End_" + i, type: "ULONG", value: segment.end });
              cmap12Groups.push({ name: "cmap12Glyph_" + i, type: "ULONG", value: segment.glyphIndex });
            }
          }
          t.segCountX2 = (segCount - segCountToRemove) * 2;
          t.searchRange = Math.pow(2, Math.floor(Math.log(segCount - segCountToRemove) / Math.log(2))) * 2;
          t.entrySelector = Math.log(t.searchRange / 2) / Math.log(2);
          t.rangeShift = t.segCountX2 - t.searchRange;
          for (let i2 = 0; i2 < endCounts.length; i2++) {
            t.fields.push(endCounts[i2]);
          }
          t.fields.push({ name: "reservedPad", type: "USHORT", value: 0 });
          for (let i2 = 0; i2 < startCounts.length; i2++) {
            t.fields.push(startCounts[i2]);
          }
          for (let i2 = 0; i2 < idDeltas.length; i2++) {
            t.fields.push(idDeltas[i2]);
          }
          for (let i2 = 0; i2 < idRangeOffsets.length; i2++) {
            t.fields.push(idRangeOffsets[i2]);
          }
          for (let i2 = 0; i2 < glyphIds.length; i2++) {
            t.fields.push(glyphIds[i2]);
          }
          t.cmap4Length = 14 + // Subtable header
          endCounts.length * 2 + 2 + // reservedPad
          startCounts.length * 2 + idDeltas.length * 2 + idRangeOffsets.length * 2 + glyphIds.length * 2;
          if (!isPlan0Only) {
            const cmap12Length = 16 + // Subtable header
            cmap12Groups.length * 4;
            t.cmap12Offset = 12 + 2 * 2 + 4 + t.cmap4Length;
            t.fields.push(...[
              { name: "cmap12Format", type: "USHORT", value: 12 },
              { name: "cmap12Reserved", type: "USHORT", value: 0 },
              { name: "cmap12Length", type: "ULONG", value: cmap12Length },
              { name: "cmap12Language", type: "ULONG", value: 0 },
              { name: "cmap12nGroups", type: "ULONG", value: cmap12Groups.length / 3 }
            ]);
            for (let i2 = 0; i2 < cmap12Groups.length; i2++) {
              t.fields.push(cmap12Groups[i2]);
            }
          }
          return t;
        }
        var cmap_default = { parse: parseCmapTable, make: makeCmapTable };
        var cffStandardStrings = [
          ".notdef",
          "space",
          "exclam",
          "quotedbl",
          "numbersign",
          "dollar",
          "percent",
          "ampersand",
          "quoteright",
          "parenleft",
          "parenright",
          "asterisk",
          "plus",
          "comma",
          "hyphen",
          "period",
          "slash",
          "zero",
          "one",
          "two",
          "three",
          "four",
          "five",
          "six",
          "seven",
          "eight",
          "nine",
          "colon",
          "semicolon",
          "less",
          "equal",
          "greater",
          "question",
          "at",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H",
          "I",
          "J",
          "K",
          "L",
          "M",
          "N",
          "O",
          "P",
          "Q",
          "R",
          "S",
          "T",
          "U",
          "V",
          "W",
          "X",
          "Y",
          "Z",
          "bracketleft",
          "backslash",
          "bracketright",
          "asciicircum",
          "underscore",
          "quoteleft",
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j",
          "k",
          "l",
          "m",
          "n",
          "o",
          "p",
          "q",
          "r",
          "s",
          "t",
          "u",
          "v",
          "w",
          "x",
          "y",
          "z",
          "braceleft",
          "bar",
          "braceright",
          "asciitilde",
          "exclamdown",
          "cent",
          "sterling",
          "fraction",
          "yen",
          "florin",
          "section",
          "currency",
          "quotesingle",
          "quotedblleft",
          "guillemotleft",
          "guilsinglleft",
          "guilsinglright",
          "fi",
          "fl",
          "endash",
          "dagger",
          "daggerdbl",
          "periodcentered",
          "paragraph",
          "bullet",
          "quotesinglbase",
          "quotedblbase",
          "quotedblright",
          "guillemotright",
          "ellipsis",
          "perthousand",
          "questiondown",
          "grave",
          "acute",
          "circumflex",
          "tilde",
          "macron",
          "breve",
          "dotaccent",
          "dieresis",
          "ring",
          "cedilla",
          "hungarumlaut",
          "ogonek",
          "caron",
          "emdash",
          "AE",
          "ordfeminine",
          "Lslash",
          "Oslash",
          "OE",
          "ordmasculine",
          "ae",
          "dotlessi",
          "lslash",
          "oslash",
          "oe",
          "germandbls",
          "onesuperior",
          "logicalnot",
          "mu",
          "trademark",
          "Eth",
          "onehalf",
          "plusminus",
          "Thorn",
          "onequarter",
          "divide",
          "brokenbar",
          "degree",
          "thorn",
          "threequarters",
          "twosuperior",
          "registered",
          "minus",
          "eth",
          "multiply",
          "threesuperior",
          "copyright",
          "Aacute",
          "Acircumflex",
          "Adieresis",
          "Agrave",
          "Aring",
          "Atilde",
          "Ccedilla",
          "Eacute",
          "Ecircumflex",
          "Edieresis",
          "Egrave",
          "Iacute",
          "Icircumflex",
          "Idieresis",
          "Igrave",
          "Ntilde",
          "Oacute",
          "Ocircumflex",
          "Odieresis",
          "Ograve",
          "Otilde",
          "Scaron",
          "Uacute",
          "Ucircumflex",
          "Udieresis",
          "Ugrave",
          "Yacute",
          "Ydieresis",
          "Zcaron",
          "aacute",
          "acircumflex",
          "adieresis",
          "agrave",
          "aring",
          "atilde",
          "ccedilla",
          "eacute",
          "ecircumflex",
          "edieresis",
          "egrave",
          "iacute",
          "icircumflex",
          "idieresis",
          "igrave",
          "ntilde",
          "oacute",
          "ocircumflex",
          "odieresis",
          "ograve",
          "otilde",
          "scaron",
          "uacute",
          "ucircumflex",
          "udieresis",
          "ugrave",
          "yacute",
          "ydieresis",
          "zcaron",
          "exclamsmall",
          "Hungarumlautsmall",
          "dollaroldstyle",
          "dollarsuperior",
          "ampersandsmall",
          "Acutesmall",
          "parenleftsuperior",
          "parenrightsuperior",
          "266 ff",
          "onedotenleader",
          "zerooldstyle",
          "oneoldstyle",
          "twooldstyle",
          "threeoldstyle",
          "fouroldstyle",
          "fiveoldstyle",
          "sixoldstyle",
          "sevenoldstyle",
          "eightoldstyle",
          "nineoldstyle",
          "commasuperior",
          "threequartersemdash",
          "periodsuperior",
          "questionsmall",
          "asuperior",
          "bsuperior",
          "centsuperior",
          "dsuperior",
          "esuperior",
          "isuperior",
          "lsuperior",
          "msuperior",
          "nsuperior",
          "osuperior",
          "rsuperior",
          "ssuperior",
          "tsuperior",
          "ff",
          "ffi",
          "ffl",
          "parenleftinferior",
          "parenrightinferior",
          "Circumflexsmall",
          "hyphensuperior",
          "Gravesmall",
          "Asmall",
          "Bsmall",
          "Csmall",
          "Dsmall",
          "Esmall",
          "Fsmall",
          "Gsmall",
          "Hsmall",
          "Ismall",
          "Jsmall",
          "Ksmall",
          "Lsmall",
          "Msmall",
          "Nsmall",
          "Osmall",
          "Psmall",
          "Qsmall",
          "Rsmall",
          "Ssmall",
          "Tsmall",
          "Usmall",
          "Vsmall",
          "Wsmall",
          "Xsmall",
          "Ysmall",
          "Zsmall",
          "colonmonetary",
          "onefitted",
          "rupiah",
          "Tildesmall",
          "exclamdownsmall",
          "centoldstyle",
          "Lslashsmall",
          "Scaronsmall",
          "Zcaronsmall",
          "Dieresissmall",
          "Brevesmall",
          "Caronsmall",
          "Dotaccentsmall",
          "Macronsmall",
          "figuredash",
          "hypheninferior",
          "Ogoneksmall",
          "Ringsmall",
          "Cedillasmall",
          "questiondownsmall",
          "oneeighth",
          "threeeighths",
          "fiveeighths",
          "seveneighths",
          "onethird",
          "twothirds",
          "zerosuperior",
          "foursuperior",
          "fivesuperior",
          "sixsuperior",
          "sevensuperior",
          "eightsuperior",
          "ninesuperior",
          "zeroinferior",
          "oneinferior",
          "twoinferior",
          "threeinferior",
          "fourinferior",
          "fiveinferior",
          "sixinferior",
          "seveninferior",
          "eightinferior",
          "nineinferior",
          "centinferior",
          "dollarinferior",
          "periodinferior",
          "commainferior",
          "Agravesmall",
          "Aacutesmall",
          "Acircumflexsmall",
          "Atildesmall",
          "Adieresissmall",
          "Aringsmall",
          "AEsmall",
          "Ccedillasmall",
          "Egravesmall",
          "Eacutesmall",
          "Ecircumflexsmall",
          "Edieresissmall",
          "Igravesmall",
          "Iacutesmall",
          "Icircumflexsmall",
          "Idieresissmall",
          "Ethsmall",
          "Ntildesmall",
          "Ogravesmall",
          "Oacutesmall",
          "Ocircumflexsmall",
          "Otildesmall",
          "Odieresissmall",
          "OEsmall",
          "Oslashsmall",
          "Ugravesmall",
          "Uacutesmall",
          "Ucircumflexsmall",
          "Udieresissmall",
          "Yacutesmall",
          "Thornsmall",
          "Ydieresissmall",
          "001.000",
          "001.001",
          "001.002",
          "001.003",
          "Black",
          "Bold",
          "Book",
          "Light",
          "Medium",
          "Regular",
          "Roman",
          "Semibold"
        ];
        var cffISOAdobeStrings = [
          ".notdef",
          "space",
          "exclam",
          "quotedbl",
          "numbersign",
          "dollar",
          "percent",
          "ampersand",
          "quoteright",
          "parenleft",
          "parenright",
          "asterisk",
          "plus",
          "comma",
          "hyphen",
          "period",
          "slash",
          "zero",
          "one",
          "two",
          "three",
          "four",
          "five",
          "six",
          "seven",
          "eight",
          "nine",
          "colon",
          "semicolon",
          "less",
          "equal",
          "greater",
          "question",
          "at",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H",
          "I",
          "J",
          "K",
          "L",
          "M",
          "N",
          "O",
          "P",
          "Q",
          "R",
          "S",
          "T",
          "U",
          "V",
          "W",
          "X",
          "Y",
          "Z",
          "bracketleft",
          "backslash",
          "bracketright",
          "asciicircum",
          "underscore",
          "quoteleft",
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j",
          "k",
          "l",
          "m",
          "n",
          "o",
          "p",
          "q",
          "r",
          "s",
          "t",
          "u",
          "v",
          "w",
          "x",
          "y",
          "z",
          "braceleft",
          "bar",
          "braceright",
          "asciitilde",
          "exclamdown",
          "cent",
          "sterling",
          "fraction",
          "yen",
          "florin",
          "section",
          "currency",
          "quotesingle",
          "quotedblleft",
          "guillemotleft",
          "guilsinglleft",
          "guilsinglright",
          "fi",
          "fl",
          "endash",
          "dagger",
          "daggerdbl",
          "periodcentered",
          "paragraph",
          "bullet",
          "quotesinglbase",
          "quotedblbase",
          "quotedblright",
          "guillemotright",
          "ellipsis",
          "perthousand",
          "questiondown",
          "grave",
          "acute",
          "circumflex",
          "tilde",
          "macron",
          "breve",
          "dotaccent",
          "dieresis",
          "ring",
          "cedilla",
          "hungarumlaut",
          "ogonek",
          "caron",
          "emdash",
          "AE",
          "ordfeminine",
          "Lslash",
          "Oslash",
          "OE",
          "ordmasculine",
          "ae",
          "dotlessi",
          "lslash",
          "oslash",
          "oe",
          "germandbls",
          "onesuperior",
          "logicalnot",
          "mu",
          "trademark",
          "Eth",
          "onehalf",
          "plusminus",
          "Thorn",
          "onequarter",
          "divide",
          "brokenbar",
          "degree",
          "thorn",
          "threequarters",
          "twosuperior",
          "registered",
          "minus",
          "eth",
          "multiply",
          "threesuperior",
          "copyright",
          "Aacute",
          "Acircumflex",
          "Adieresis",
          "Agrave",
          "Aring",
          "Atilde",
          "Ccedilla",
          "Eacute",
          "Ecircumflex",
          "Edieresis",
          "Egrave",
          "Iacute",
          "Icircumflex",
          "Idieresis",
          "Igrave",
          "Ntilde",
          "Oacute",
          "Ocircumflex",
          "Odieresis",
          "Ograve",
          "Otilde",
          "Scaron",
          "Uacute",
          "Ucircumflex",
          "Udieresis",
          "Ugrave",
          "Yacute",
          "Ydieresis",
          "Zcaron",
          "aacute",
          "acircumflex",
          "adieresis",
          "agrave",
          "aring",
          "atilde",
          "ccedilla",
          "eacute",
          "ecircumflex",
          "edieresis",
          "egrave",
          "iacute",
          "icircumflex",
          "idieresis",
          "igrave",
          "ntilde",
          "oacute",
          "ocircumflex",
          "odieresis",
          "ograve",
          "otilde",
          "scaron",
          "uacute",
          "ucircumflex",
          "udieresis",
          "ugrave",
          "yacute",
          "ydieresis",
          "zcaron"
        ];
        var cffIExpertStrings = [
          ".notdef",
          "space",
          "exclamsmall",
          "Hungarumlautsmall",
          "dollaroldstyle",
          "dollarsuperior",
          "ampersandsmall",
          "Acutesmall",
          "parenleftsuperior",
          "parenrightsuperior",
          "twodotenleader",
          "onedotenleader",
          "comma",
          "hyphen",
          "period",
          "fraction",
          "zerooldstyle",
          "oneoldstyle",
          "twooldstyle",
          "threeoldstyle",
          "fouroldstyle",
          "fiveoldstyle",
          "sixoldstyle",
          "sevenoldstyle",
          "eightoldstyle",
          "nineoldstyle",
          "colon",
          "semicolon",
          "commasuperior",
          "threequartersemdash",
          "periodsuperior",
          "questionsmall",
          "asuperior",
          "bsuperior",
          "centsuperior",
          "dsuperior",
          "esuperior",
          "isuperior",
          "lsuperior",
          "msuperior",
          "nsuperior",
          "osuperior",
          "rsuperior",
          "ssuperior",
          "tsuperior",
          "ff",
          "fi",
          "fl",
          "ffi",
          "ffl",
          "parenleftinferior",
          "parenrightinferior",
          "Circumflexsmall",
          "hyphensuperior",
          "Gravesmall",
          "Asmall",
          "Bsmall",
          "Csmall",
          "Dsmall",
          "Esmall",
          "Fsmall",
          "Gsmall",
          "Hsmall",
          "Ismall",
          "Jsmall",
          "Ksmall",
          "Lsmall",
          "Msmall",
          "Nsmall",
          "Osmall",
          "Psmall",
          "Qsmall",
          "Rsmall",
          "Ssmall",
          "Tsmall",
          "Usmall",
          "Vsmall",
          "Wsmall",
          "Xsmall",
          "Ysmall",
          "Zsmall",
          "colonmonetary",
          "onefitted",
          "rupiah",
          "Tildesmall",
          "exclamdownsmall",
          "centoldstyle",
          "Lslashsmall",
          "Scaronsmall",
          "Zcaronsmall",
          "Dieresissmall",
          "Brevesmall",
          "Caronsmall",
          "Dotaccentsmall",
          "Macronsmall",
          "figuredash",
          "hypheninferior",
          "Ogoneksmall",
          "Ringsmall",
          "Cedillasmall",
          "onequarter",
          "onehalf",
          "threequarters",
          "questiondownsmall",
          "oneeighth",
          "threeeighths",
          "fiveeighths",
          "seveneighths",
          "onethird",
          "twothirds",
          "zerosuperior",
          "onesuperior",
          "twosuperior",
          "threesuperior",
          "foursuperior",
          "fivesuperior",
          "sixsuperior",
          "sevensuperior",
          "eightsuperior",
          "ninesuperior",
          "zeroinferior",
          "oneinferior",
          "twoinferior",
          "threeinferior",
          "fourinferior",
          "fiveinferior",
          "sixinferior",
          "seveninferior",
          "eightinferior",
          "nineinferior",
          "centinferior",
          "dollarinferior",
          "periodinferior",
          "commainferior",
          "Agravesmall",
          "Aacutesmall",
          "Acircumflexsmall",
          "Atildesmall",
          "Adieresissmall",
          "Aringsmall",
          "AEsmall",
          "Ccedillasmall",
          "Egravesmall",
          "Eacutesmall",
          "Ecircumflexsmall",
          "Edieresissmall",
          "Igravesmall",
          "Iacutesmall",
          "Icircumflexsmall",
          "Idieresissmall",
          "Ethsmall",
          "Ntildesmall",
          "Ogravesmall",
          "Oacutesmall",
          "Ocircumflexsmall",
          "Otildesmall",
          "Odieresissmall",
          "OEsmall",
          "Oslashsmall",
          "Ugravesmall",
          "Uacutesmall",
          "Ucircumflexsmall",
          "Udieresissmall",
          "Yacutesmall",
          "Thornsmall",
          "Ydieresissmall"
        ];
        var cffExpertSubsetStrings = [
          ".notdef",
          "space",
          "dollaroldstyle",
          "dollarsuperior",
          "parenleftsuperior",
          "parenrightsuperior",
          "twodotenleader",
          "onedotenleader",
          "comma",
          "hyphen",
          "period",
          "fraction",
          "zerooldstyle",
          "oneoldstyle",
          "twooldstyle",
          "threeoldstyle",
          "fouroldstyle",
          "fiveoldstyle",
          "sixoldstyle",
          "sevenoldstyle",
          "eightoldstyle",
          "nineoldstyle",
          "colon",
          "semicolon",
          "commasuperior",
          "threequartersemdash",
          "periodsuperior",
          "asuperior",
          "bsuperior",
          "centsuperior",
          "dsuperior",
          "esuperior",
          "isuperior",
          "lsuperior",
          "msuperior",
          "nsuperior",
          "osuperior",
          "rsuperior",
          "ssuperior",
          "tsuperior",
          "ff",
          "fi",
          "fl",
          "ffi",
          "ffl",
          "parenleftinferior",
          "parenrightinferior",
          "hyphensuperior",
          "colonmonetary",
          "onefitted",
          "rupiah",
          "centoldstyle",
          "figuredash",
          "hypheninferior",
          "onequarter",
          "onehalf",
          "threequarters",
          "oneeighth",
          "threeeighths",
          "fiveeighths",
          "seveneighths",
          "onethird",
          "twothirds",
          "zerosuperior",
          "onesuperior",
          "twosuperior",
          "threesuperior",
          "foursuperior",
          "fivesuperior",
          "sixsuperior",
          "sevensuperior",
          "eightsuperior",
          "ninesuperior",
          "zeroinferior",
          "oneinferior",
          "twoinferior",
          "threeinferior",
          "fourinferior",
          "fiveinferior",
          "sixinferior",
          "seveninferior",
          "eightinferior",
          "nineinferior",
          "centinferior",
          "dollarinferior",
          "periodinferior",
          "commainferior"
        ];
        var cffStandardEncoding = [
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "space",
          "exclam",
          "quotedbl",
          "numbersign",
          "dollar",
          "percent",
          "ampersand",
          "quoteright",
          "parenleft",
          "parenright",
          "asterisk",
          "plus",
          "comma",
          "hyphen",
          "period",
          "slash",
          "zero",
          "one",
          "two",
          "three",
          "four",
          "five",
          "six",
          "seven",
          "eight",
          "nine",
          "colon",
          "semicolon",
          "less",
          "equal",
          "greater",
          "question",
          "at",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H",
          "I",
          "J",
          "K",
          "L",
          "M",
          "N",
          "O",
          "P",
          "Q",
          "R",
          "S",
          "T",
          "U",
          "V",
          "W",
          "X",
          "Y",
          "Z",
          "bracketleft",
          "backslash",
          "bracketright",
          "asciicircum",
          "underscore",
          "quoteleft",
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j",
          "k",
          "l",
          "m",
          "n",
          "o",
          "p",
          "q",
          "r",
          "s",
          "t",
          "u",
          "v",
          "w",
          "x",
          "y",
          "z",
          "braceleft",
          "bar",
          "braceright",
          "asciitilde",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "exclamdown",
          "cent",
          "sterling",
          "fraction",
          "yen",
          "florin",
          "section",
          "currency",
          "quotesingle",
          "quotedblleft",
          "guillemotleft",
          "guilsinglleft",
          "guilsinglright",
          "fi",
          "fl",
          "",
          "endash",
          "dagger",
          "daggerdbl",
          "periodcentered",
          "",
          "paragraph",
          "bullet",
          "quotesinglbase",
          "quotedblbase",
          "quotedblright",
          "guillemotright",
          "ellipsis",
          "perthousand",
          "",
          "questiondown",
          "",
          "grave",
          "acute",
          "circumflex",
          "tilde",
          "macron",
          "breve",
          "dotaccent",
          "dieresis",
          "",
          "ring",
          "cedilla",
          "",
          "hungarumlaut",
          "ogonek",
          "caron",
          "emdash",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "AE",
          "",
          "ordfeminine",
          "",
          "",
          "",
          "",
          "Lslash",
          "Oslash",
          "OE",
          "ordmasculine",
          "",
          "",
          "",
          "",
          "",
          "ae",
          "",
          "",
          "",
          "dotlessi",
          "",
          "",
          "lslash",
          "oslash",
          "oe",
          "germandbls"
        ];
        var cffExpertEncoding = [
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "space",
          "exclamsmall",
          "Hungarumlautsmall",
          "",
          "dollaroldstyle",
          "dollarsuperior",
          "ampersandsmall",
          "Acutesmall",
          "parenleftsuperior",
          "parenrightsuperior",
          "twodotenleader",
          "onedotenleader",
          "comma",
          "hyphen",
          "period",
          "fraction",
          "zerooldstyle",
          "oneoldstyle",
          "twooldstyle",
          "threeoldstyle",
          "fouroldstyle",
          "fiveoldstyle",
          "sixoldstyle",
          "sevenoldstyle",
          "eightoldstyle",
          "nineoldstyle",
          "colon",
          "semicolon",
          "commasuperior",
          "threequartersemdash",
          "periodsuperior",
          "questionsmall",
          "",
          "asuperior",
          "bsuperior",
          "centsuperior",
          "dsuperior",
          "esuperior",
          "",
          "",
          "isuperior",
          "",
          "",
          "lsuperior",
          "msuperior",
          "nsuperior",
          "osuperior",
          "",
          "",
          "rsuperior",
          "ssuperior",
          "tsuperior",
          "",
          "ff",
          "fi",
          "fl",
          "ffi",
          "ffl",
          "parenleftinferior",
          "",
          "parenrightinferior",
          "Circumflexsmall",
          "hyphensuperior",
          "Gravesmall",
          "Asmall",
          "Bsmall",
          "Csmall",
          "Dsmall",
          "Esmall",
          "Fsmall",
          "Gsmall",
          "Hsmall",
          "Ismall",
          "Jsmall",
          "Ksmall",
          "Lsmall",
          "Msmall",
          "Nsmall",
          "Osmall",
          "Psmall",
          "Qsmall",
          "Rsmall",
          "Ssmall",
          "Tsmall",
          "Usmall",
          "Vsmall",
          "Wsmall",
          "Xsmall",
          "Ysmall",
          "Zsmall",
          "colonmonetary",
          "onefitted",
          "rupiah",
          "Tildesmall",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "exclamdownsmall",
          "centoldstyle",
          "Lslashsmall",
          "",
          "",
          "Scaronsmall",
          "Zcaronsmall",
          "Dieresissmall",
          "Brevesmall",
          "Caronsmall",
          "",
          "Dotaccentsmall",
          "",
          "",
          "Macronsmall",
          "",
          "",
          "figuredash",
          "hypheninferior",
          "",
          "",
          "Ogoneksmall",
          "Ringsmall",
          "Cedillasmall",
          "",
          "",
          "",
          "onequarter",
          "onehalf",
          "threequarters",
          "questiondownsmall",
          "oneeighth",
          "threeeighths",
          "fiveeighths",
          "seveneighths",
          "onethird",
          "twothirds",
          "",
          "",
          "zerosuperior",
          "onesuperior",
          "twosuperior",
          "threesuperior",
          "foursuperior",
          "fivesuperior",
          "sixsuperior",
          "sevensuperior",
          "eightsuperior",
          "ninesuperior",
          "zeroinferior",
          "oneinferior",
          "twoinferior",
          "threeinferior",
          "fourinferior",
          "fiveinferior",
          "sixinferior",
          "seveninferior",
          "eightinferior",
          "nineinferior",
          "centinferior",
          "dollarinferior",
          "periodinferior",
          "commainferior",
          "Agravesmall",
          "Aacutesmall",
          "Acircumflexsmall",
          "Atildesmall",
          "Adieresissmall",
          "Aringsmall",
          "AEsmall",
          "Ccedillasmall",
          "Egravesmall",
          "Eacutesmall",
          "Ecircumflexsmall",
          "Edieresissmall",
          "Igravesmall",
          "Iacutesmall",
          "Icircumflexsmall",
          "Idieresissmall",
          "Ethsmall",
          "Ntildesmall",
          "Ogravesmall",
          "Oacutesmall",
          "Ocircumflexsmall",
          "Otildesmall",
          "Odieresissmall",
          "OEsmall",
          "Oslashsmall",
          "Ugravesmall",
          "Uacutesmall",
          "Ucircumflexsmall",
          "Udieresissmall",
          "Yacutesmall",
          "Thornsmall",
          "Ydieresissmall"
        ];
        var standardNames = [
          ".notdef",
          ".null",
          "nonmarkingreturn",
          "space",
          "exclam",
          "quotedbl",
          "numbersign",
          "dollar",
          "percent",
          "ampersand",
          "quotesingle",
          "parenleft",
          "parenright",
          "asterisk",
          "plus",
          "comma",
          "hyphen",
          "period",
          "slash",
          "zero",
          "one",
          "two",
          "three",
          "four",
          "five",
          "six",
          "seven",
          "eight",
          "nine",
          "colon",
          "semicolon",
          "less",
          "equal",
          "greater",
          "question",
          "at",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H",
          "I",
          "J",
          "K",
          "L",
          "M",
          "N",
          "O",
          "P",
          "Q",
          "R",
          "S",
          "T",
          "U",
          "V",
          "W",
          "X",
          "Y",
          "Z",
          "bracketleft",
          "backslash",
          "bracketright",
          "asciicircum",
          "underscore",
          "grave",
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j",
          "k",
          "l",
          "m",
          "n",
          "o",
          "p",
          "q",
          "r",
          "s",
          "t",
          "u",
          "v",
          "w",
          "x",
          "y",
          "z",
          "braceleft",
          "bar",
          "braceright",
          "asciitilde",
          "Adieresis",
          "Aring",
          "Ccedilla",
          "Eacute",
          "Ntilde",
          "Odieresis",
          "Udieresis",
          "aacute",
          "agrave",
          "acircumflex",
          "adieresis",
          "atilde",
          "aring",
          "ccedilla",
          "eacute",
          "egrave",
          "ecircumflex",
          "edieresis",
          "iacute",
          "igrave",
          "icircumflex",
          "idieresis",
          "ntilde",
          "oacute",
          "ograve",
          "ocircumflex",
          "odieresis",
          "otilde",
          "uacute",
          "ugrave",
          "ucircumflex",
          "udieresis",
          "dagger",
          "degree",
          "cent",
          "sterling",
          "section",
          "bullet",
          "paragraph",
          "germandbls",
          "registered",
          "copyright",
          "trademark",
          "acute",
          "dieresis",
          "notequal",
          "AE",
          "Oslash",
          "infinity",
          "plusminus",
          "lessequal",
          "greaterequal",
          "yen",
          "mu",
          "partialdiff",
          "summation",
          "product",
          "pi",
          "integral",
          "ordfeminine",
          "ordmasculine",
          "Omega",
          "ae",
          "oslash",
          "questiondown",
          "exclamdown",
          "logicalnot",
          "radical",
          "florin",
          "approxequal",
          "Delta",
          "guillemotleft",
          "guillemotright",
          "ellipsis",
          "nonbreakingspace",
          "Agrave",
          "Atilde",
          "Otilde",
          "OE",
          "oe",
          "endash",
          "emdash",
          "quotedblleft",
          "quotedblright",
          "quoteleft",
          "quoteright",
          "divide",
          "lozenge",
          "ydieresis",
          "Ydieresis",
          "fraction",
          "currency",
          "guilsinglleft",
          "guilsinglright",
          "fi",
          "fl",
          "daggerdbl",
          "periodcentered",
          "quotesinglbase",
          "quotedblbase",
          "perthousand",
          "Acircumflex",
          "Ecircumflex",
          "Aacute",
          "Edieresis",
          "Egrave",
          "Iacute",
          "Icircumflex",
          "Idieresis",
          "Igrave",
          "Oacute",
          "Ocircumflex",
          "apple",
          "Ograve",
          "Uacute",
          "Ucircumflex",
          "Ugrave",
          "dotlessi",
          "circumflex",
          "tilde",
          "macron",
          "breve",
          "dotaccent",
          "ring",
          "cedilla",
          "hungarumlaut",
          "ogonek",
          "caron",
          "Lslash",
          "lslash",
          "Scaron",
          "scaron",
          "Zcaron",
          "zcaron",
          "brokenbar",
          "Eth",
          "eth",
          "Yacute",
          "yacute",
          "Thorn",
          "thorn",
          "minus",
          "multiply",
          "onesuperior",
          "twosuperior",
          "threesuperior",
          "onehalf",
          "onequarter",
          "threequarters",
          "franc",
          "Gbreve",
          "gbreve",
          "Idotaccent",
          "Scedilla",
          "scedilla",
          "Cacute",
          "cacute",
          "Ccaron",
          "ccaron",
          "dcroat"
        ];
        function DefaultEncoding(font) {
          this.font = font;
        }
        DefaultEncoding.prototype.charToGlyphIndex = function(c) {
          const code = c.codePointAt(0);
          const glyphs = this.font.glyphs;
          if (glyphs) {
            for (let i = 0; i < glyphs.length; i += 1) {
              const glyph = glyphs.get(i);
              for (let j = 0; j < glyph.unicodes.length; j += 1) {
                if (glyph.unicodes[j] === code) {
                  return i;
                }
              }
            }
          }
          return null;
        };
        function CmapEncoding(cmap) {
          this.cmap = cmap;
        }
        CmapEncoding.prototype.charToGlyphIndex = function(c) {
          return this.cmap.glyphIndexMap[c.codePointAt(0)] || 0;
        };
        function CffEncoding(encoding, charset) {
          this.encoding = encoding;
          this.charset = charset;
        }
        CffEncoding.prototype.charToGlyphIndex = function(s) {
          const code = s.codePointAt(0);
          const charName = this.encoding[code];
          return this.charset.indexOf(charName);
        };
        function GlyphNames(post) {
          switch (post.version) {
            case 1:
              this.names = standardNames.slice();
              break;
            case 2:
              this.names = new Array(post.numberOfGlyphs);
              for (let i = 0; i < post.numberOfGlyphs; i++) {
                if (post.glyphNameIndex[i] < standardNames.length) {
                  this.names[i] = standardNames[post.glyphNameIndex[i]];
                } else {
                  this.names[i] = post.names[post.glyphNameIndex[i] - standardNames.length];
                }
              }
              break;
            case 2.5:
              this.names = new Array(post.numberOfGlyphs);
              for (let i = 0; i < post.numberOfGlyphs; i++) {
                this.names[i] = standardNames[i + post.glyphNameIndex[i]];
              }
              break;
            case 3:
              this.names = [];
              break;
            default:
              this.names = [];
              break;
          }
        }
        GlyphNames.prototype.nameToGlyphIndex = function(name) {
          return this.names.indexOf(name);
        };
        GlyphNames.prototype.glyphIndexToName = function(gid) {
          return this.names[gid];
        };
        function addGlyphNamesAll(font) {
          let glyph;
          const glyphIndexMap = font.tables.cmap.glyphIndexMap;
          const charCodes = Object.keys(glyphIndexMap);
          for (let i = 0; i < charCodes.length; i += 1) {
            const c = charCodes[i];
            const glyphIndex = glyphIndexMap[c];
            glyph = font.glyphs.get(glyphIndex);
            glyph.addUnicode(parseInt(c));
          }
          for (let i = 0; i < font.glyphs.length; i += 1) {
            glyph = font.glyphs.get(i);
            if (font.cffEncoding) {
              glyph.name = font.cffEncoding.charset[i];
            } else if (font.glyphNames.names) {
              glyph.name = font.glyphNames.glyphIndexToName(i);
            }
          }
        }
        function addGlyphNamesToUnicodeMap(font) {
          font._IndexToUnicodeMap = {};
          const glyphIndexMap = font.tables.cmap.glyphIndexMap;
          const charCodes = Object.keys(glyphIndexMap);
          for (let i = 0; i < charCodes.length; i += 1) {
            const c = charCodes[i];
            let glyphIndex = glyphIndexMap[c];
            if (font._IndexToUnicodeMap[glyphIndex] === void 0) {
              font._IndexToUnicodeMap[glyphIndex] = {
                unicodes: [parseInt(c)]
              };
            } else {
              font._IndexToUnicodeMap[glyphIndex].unicodes.push(parseInt(c));
            }
          }
        }
        function addGlyphNames(font, opt) {
          if (opt.lowMemory) {
            addGlyphNamesToUnicodeMap(font);
          } else {
            addGlyphNamesAll(font);
          }
        }
        function line(ctx, x1, y1, x2, y2) {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        var draw_default = { line };
        function parseCpalTable(data2, start) {
          const p = new Parser(data2, start);
          const version = p.parseShort();
          if (version !== 0) {
            console.warn("Only CPALv0 is currently fully supported.");
          }
          const numPaletteEntries = p.parseShort();
          const numPalettes = p.parseShort();
          const numColorRecords = p.parseShort();
          const colorRecordsArrayOffset = p.parseOffset32();
          const colorRecordIndices = p.parseUShortList(numPalettes);
          p.relativeOffset = colorRecordsArrayOffset;
          const colorRecords = p.parseULongList(numColorRecords);
          p.relativeOffset = colorRecordsArrayOffset;
          return {
            version,
            numPaletteEntries,
            colorRecords,
            colorRecordIndices
          };
        }
        function makeCpalTable({ version = 0, numPaletteEntries = 0, colorRecords = [], colorRecordIndices = [0] }) {
          check_default.argument(version === 0, "Only CPALv0 are supported.");
          check_default.argument(colorRecords.length, "No colorRecords given.");
          check_default.argument(colorRecordIndices.length, "No colorRecordIndices given.");
          if (colorRecordIndices.length > 1) {
            check_default.argument(numPaletteEntries, "Can't infer numPaletteEntries on multiple colorRecordIndices");
          }
          return new table_default.Table("CPAL", [
            { name: "version", type: "USHORT", value: version },
            { name: "numPaletteEntries", type: "USHORT", value: numPaletteEntries || colorRecords.length },
            { name: "numPalettes", type: "USHORT", value: colorRecordIndices.length },
            { name: "numColorRecords", type: "USHORT", value: colorRecords.length },
            { name: "colorRecordsArrayOffset", type: "ULONG", value: 12 + 2 * colorRecordIndices.length },
            ...colorRecordIndices.map((palette, i) => ({ name: "colorRecordIndices_" + i, type: "USHORT", value: palette })),
            ...colorRecords.map((color, i) => ({ name: "colorRecords_" + i, type: "ULONG", value: color }))
          ]);
        }
        function parseCPALColor(bgra) {
          var b = (bgra & 4278190080) >> 24;
          var g = (bgra & 16711680) >> 16;
          var r = (bgra & 65280) >> 8;
          var a = bgra & 255;
          b = b + 256 & 255;
          g = g + 256 & 255;
          r = r + 256 & 255;
          a = (a + 256 & 255) / 255;
          return { b, g, r, a };
        }
        function getPaletteColor(font, index, palette = 0, colorFormat = "hexa") {
          if (index == 65535) {
            return "currentColor";
          }
          const cpalTable = font && font.tables && font.tables.cpal;
          if (!cpalTable) return "currentColor";
          if (palette > cpalTable.colorRecordIndices.length - 1) {
            throw new Error(`Palette index out of range (colorRecordIndices.length: ${cpalTable.colorRecordIndices.length}, index: ${index})`);
          }
          if (index > cpalTable.numPaletteEntries) {
            throw new Error(`Color index out of range (numPaletteEntries: ${cpalTable.numPaletteEntries}, index: ${index})`);
          }
          const lookupIndex = cpalTable.colorRecordIndices[palette] + index;
          if (lookupIndex > cpalTable.colorRecords) {
            throw new Error(`Color index out of range (colorRecords.length: ${cpalTable.colorRecords.length}, lookupIndex: ${lookupIndex})`);
          }
          const color = parseCPALColor(cpalTable.colorRecords[lookupIndex]);
          if (colorFormat === "bgra") {
            return color;
          }
          return formatColor(color, colorFormat);
        }
        function toHex(d) {
          return ("0" + parseInt(d).toString(16)).slice(-2);
        }
        function rgbToHSL(bgra) {
          const r = bgra.r / 255;
          const g = bgra.g / 255;
          const b = bgra.b / 255;
          const max = Math.max(r, g, b), min = Math.min(r, g, b);
          let h, s, l = (max + min) / 2;
          if (max === min) {
            h = s = 0;
          } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
              case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
              case g:
                h = (b - r) / d + 2;
                break;
              case b:
                h = (r - g) / d + 4;
                break;
            }
            h /= 6;
          }
          return {
            h: h * 360,
            s: s * 100,
            l: l * 100
          };
        }
        function hslToRGB(hsla) {
          let { h, s, l, a } = hsla;
          h = h % 360;
          s /= 100;
          l /= 100;
          const c = (1 - Math.abs(2 * l - 1)) * s;
          const x = c * (1 - Math.abs(h / 60 % 2 - 1));
          const m = l - c / 2;
          let r = 0, g = 0, b = 0;
          if (0 <= h && h < 60) {
            r = c;
            g = x;
            b = 0;
          } else if (60 <= h && h < 120) {
            r = x;
            g = c;
            b = 0;
          } else if (120 <= h && h < 180) {
            r = 0;
            g = c;
            b = x;
          } else if (180 <= h && h < 240) {
            r = 0;
            g = x;
            b = c;
          } else if (240 <= h && h < 300) {
            r = x;
            g = 0;
            b = c;
          } else if (300 <= h && h <= 360) {
            r = c;
            g = 0;
            b = x;
          }
          return {
            r: Math.round((r + m) * 255),
            g: Math.round((g + m) * 255),
            b: Math.round((b + m) * 255),
            a
          };
        }
        function bgraToRaw(color) {
          return parseInt(`0x${toHex(color.b)}${toHex(color.g)}${toHex(color.r)}${toHex(color.a * 255)}`, 16);
        }
        function parseColor(color, targetFormat = "hexa") {
          const returnRaw = targetFormat == "raw" || targetFormat == "cpal";
          const isRaw = Number.isInteger(color);
          let validFormat = true;
          if (isRaw && returnRaw || color === "currentColor") {
            return color;
          } else if (typeof color === "object") {
            if (targetFormat == "bgra") {
              return color;
            }
            if (returnRaw) {
              return bgraToRaw(color);
            }
          } else if (!isRaw && /^#([a-f0-9]{3}|[a-f0-9]{4}|[a-f0-9]{6}|[a-f0-9]{8})$/i.test(color.trim())) {
            color = color.trim().substring(1);
            switch (color.length) {
              case 3:
                color = {
                  r: parseInt(color[0].repeat(2), 16),
                  g: parseInt(color[1].repeat(2), 16),
                  b: parseInt(color[2].repeat(2), 16),
                  a: 1
                };
                break;
              case 4:
                color = {
                  r: parseInt(color[0].repeat(2), 16),
                  g: parseInt(color[1].repeat(2), 16),
                  b: parseInt(color[2].repeat(2), 16),
                  a: parseInt(color[3].repeat(2), 16) / 255
                };
                break;
              case 6:
                color = {
                  r: parseInt(color[0] + color[1], 16),
                  g: parseInt(color[2] + color[3], 16),
                  b: parseInt(color[4] + color[5], 16),
                  a: 1
                };
                break;
              case 8:
                color = {
                  r: parseInt(color[0] + color[1], 16),
                  g: parseInt(color[2] + color[3], 16),
                  b: parseInt(color[4] + color[5], 16),
                  a: parseInt(color[6] + color[7], 16) / 255
                };
                break;
            }
            if (targetFormat == "bgra") {
              return color;
            }
          } else if (typeof document !== "undefined" && /^[a-z]+$/i.test(color)) {
            const ctx = document.createElement("canvas").getContext("2d");
            ctx.fillStyle = color;
            const detectedColor = formatColor(ctx.fillStyle, "hexa");
            if (detectedColor === "#000000ff" && color.toLowerCase() !== "black") {
              validFormat = false;
            } else {
              color = detectedColor;
            }
          } else {
            color = color.trim();
            const rgbaRegex = /rgba?\(\s*(?:(\d*\.\d+)(%?)|(\d+)(%?))\s*(?:,|\s*)\s*(?:(\d*\.\d+)(%?)|(\d+)(%?))\s*(?:,|\s*)\s*(?:(\d*\.\d+)(%?)|(\d+)(%?))\s*(?:(?:,|\s|\/)\s*(?:(0*(?:\.\d+)?()|0*1(?:\.0+)?())|(?:\.\d+)|(\d+)(%)|(\d*\.\d+)(%)))?\s*\)/;
            if (rgbaRegex.test(color)) {
              const matches = color.match(rgbaRegex).filter((i) => typeof i !== "undefined");
              color = {
                r: Math.round(parseFloat(matches[1]) / (matches[2] ? 100 / 255 : 1)),
                g: Math.round(parseFloat(matches[3]) / (matches[4] ? 100 / 255 : 1)),
                b: Math.round(parseFloat(matches[5]) / (matches[6] ? 100 / 255 : 1)),
                a: !matches[7] ? 1 : parseFloat(matches[7]) / (matches[8] ? 100 : 1)
              };
            } else {
              const hslaRegex = /hsla?\(\s*(?:(\d*\.\d+|\d+)(deg|turn|))\s*(?:,|\s*)\s*(?:(\d*\.\d+)%?|(\d+)%?)\s*(?:,|\s*)\s*(?:(\d*\.\d+)%?|(\d+)%?)\s*(?:(?:,|\s|\/)\s*(?:(0*(?:\.\d+)?()|0*1(?:\.0+)?())|(?:\.\d+)|(\d+)(%)|(\d*\.\d+)(%)))?\s*\)/;
              if (hslaRegex.test(color)) {
                const matches = color.match(hslaRegex).filter((i) => typeof i !== "undefined");
                color = hslToRGB({
                  h: parseFloat(matches[1]) * (matches[2] === "turn" ? 360 : 1),
                  s: parseFloat(matches[3]),
                  l: parseFloat(matches[4]),
                  a: !matches[5] ? 1 : parseFloat(matches[5]) / (matches[6] ? 100 : 1)
                });
              } else {
                validFormat = false;
              }
            }
          }
          if (!validFormat) {
            throw new Error(`Invalid color format: ${color}`);
          }
          return formatColor(color, targetFormat);
        }
        function formatColor(bgra, format = "hexa") {
          if (bgra === "currentColor") return bgra;
          if (Number.isInteger(bgra)) {
            if (format == "raw" || format == "cpal") {
              return bgra;
            }
            bgra = parseCPALColor(bgra);
          } else if (typeof bgra !== "object") {
            bgra = parseColor(bgra, "bgra");
          }
          let hsl = ["hsl", "hsla"].includes(format) ? rgbToHSL(bgra) : null;
          switch (format) {
            case "rgba":
              return `rgba(${bgra.r}, ${bgra.g}, ${bgra.b}, ${parseFloat(bgra.a.toFixed(3))})`;
            case "rgb":
              return `rgb(${bgra.r}, ${bgra.g}, ${bgra.b})`;
            case "hex":
            case "hex6":
            case "hex-6":
              return `#${toHex(bgra.r)}${toHex(bgra.g)}${toHex(bgra.b)}`;
            case "hexa":
            case "hex8":
            case "hex-8":
              return `#${toHex(bgra.r)}${toHex(bgra.g)}${toHex(bgra.b)}${toHex(bgra.a * 255)}`;
            case "hsl":
              return `hsl(${hsl.h.toFixed(2)}, ${hsl.s.toFixed(2)}%, ${hsl.l.toFixed(2)}%)`;
            case "hsla":
              return `hsla(${hsl.h.toFixed(2)}, ${hsl.s.toFixed(2)}%, ${hsl.l.toFixed(2)}%, ${parseFloat(bgra.a.toFixed(3))})`;
            case "bgra":
              return bgra;
            case "raw":
            case "cpal":
              return bgraToRaw(bgra);
            default:
              throw new Error("Unknown color format: " + format);
          }
        }
        var cpal_default = { parse: parseCpalTable, make: makeCpalTable, getPaletteColor, parseColor, formatColor };
        function getPathDefinition(glyph, path) {
          let _path = path || new path_default();
          return {
            configurable: true,
            get: function() {
              if (typeof _path === "function") {
                _path = _path();
              }
              return _path;
            },
            set: function(p) {
              _path = p;
            }
          };
        }
        function Glyph(options) {
          this.bindConstructorValues(options);
        }
        Glyph.prototype.bindConstructorValues = function(options) {
          this.index = options.index || 0;
          if (options.name === ".notdef") {
            options.unicode = void 0;
          } else if (options.name === ".null") {
            options.unicode = 0;
          }
          if (options.unicode === 0 && options.name !== ".null") {
            throw new Error('The unicode value "0" is reserved for the glyph name ".null" and cannot be used by any other glyph.');
          }
          this.name = options.name || null;
          this.unicode = options.unicode;
          this.unicodes = options.unicodes || (options.unicode !== void 0 ? [options.unicode] : []);
          if ("xMin" in options) {
            this.xMin = options.xMin;
          }
          if ("yMin" in options) {
            this.yMin = options.yMin;
          }
          if ("xMax" in options) {
            this.xMax = options.xMax;
          }
          if ("yMax" in options) {
            this.yMax = options.yMax;
          }
          if ("advanceWidth" in options) {
            this.advanceWidth = options.advanceWidth;
          }
          if ("leftSideBearing" in options) {
            this.leftSideBearing = options.leftSideBearing;
          }
          if ("points" in options) {
            this.points = options.points;
          }
          Object.defineProperty(this, "path", getPathDefinition(this, options.path));
        };
        Glyph.prototype.addUnicode = function(unicode) {
          if (this.unicodes.length === 0) {
            this.unicode = unicode;
          }
          this.unicodes.push(unicode);
        };
        Glyph.prototype.getBoundingBox = function() {
          return this.path.getBoundingBox();
        };
        Glyph.prototype.getPath = function(x, y, fontSize, options, font) {
          x = x !== void 0 ? x : 0;
          y = y !== void 0 ? y : 0;
          fontSize = fontSize !== void 0 ? fontSize : 72;
          options = Object.assign({}, font && font.defaultRenderOptions, options);
          let commands;
          let hPoints;
          let xScale = options.xScale;
          let yScale = options.yScale;
          const scale = 1 / (this.path.unitsPerEm || 1e3) * fontSize;
          let useGlyph = this;
          if (font && font.variation) {
            useGlyph = font.variation.getTransform(this, options.variation);
            commands = useGlyph.path.commands;
          }
          if (options.hinting && font && font.hinting) {
            hPoints = useGlyph.path && font.hinting.exec(useGlyph, fontSize, options);
          }
          if (hPoints) {
            commands = font.hinting.getCommands(hPoints);
            x = Math.round(x);
            y = Math.round(y);
            xScale = yScale = 1;
          } else {
            commands = useGlyph.path.commands;
            if (xScale === void 0) xScale = scale;
            if (yScale === void 0) yScale = scale;
          }
          const p = new path_default();
          if (options.drawSVG) {
            const svgImage = this.getSvgImage(font);
            if (svgImage) {
              const layer = new path_default();
              layer._image = {
                image: svgImage.image,
                x: x + svgImage.leftSideBearing * scale,
                y: y - svgImage.baseline * scale,
                width: svgImage.image.width * scale,
                height: svgImage.image.height * scale
              };
              p._layers = [layer];
              return p;
            }
          }
          if (options.drawLayers) {
            const layers = this.getLayers(font);
            if (layers && layers.length) {
              p._layers = [];
              for (let i = 0; i < layers.length; i += 1) {
                const layer = layers[i];
                let color = getPaletteColor(font, layer.paletteIndex, options.usePalette);
                if (color === "currentColor") {
                  color = options.fill || "black";
                } else {
                  color = formatColor(color, options.colorFormat || "rgba");
                }
                options = Object.assign({}, options, { fill: color });
                p._layers.push(this.getPath.call(layer.glyph, x, y, fontSize, options, font));
              }
              return p;
            }
          }
          p.fill = options.fill || this.path.fill;
          p.stroke = this.path.stroke;
          p.strokeWidth = this.path.strokeWidth * scale;
          for (let i = 0; i < commands.length; i += 1) {
            const cmd = commands[i];
            if (cmd.type === "M") {
              p.moveTo(x + cmd.x * xScale, y + -cmd.y * yScale);
            } else if (cmd.type === "L") {
              p.lineTo(x + cmd.x * xScale, y + -cmd.y * yScale);
            } else if (cmd.type === "Q") {
              p.quadraticCurveTo(
                x + cmd.x1 * xScale,
                y + -cmd.y1 * yScale,
                x + cmd.x * xScale,
                y + -cmd.y * yScale
              );
            } else if (cmd.type === "C") {
              p.curveTo(
                x + cmd.x1 * xScale,
                y + -cmd.y1 * yScale,
                x + cmd.x2 * xScale,
                y + -cmd.y2 * yScale,
                x + cmd.x * xScale,
                y + -cmd.y * yScale
              );
            } else if (cmd.type === "Z" && p.stroke && p.strokeWidth) {
              p.closePath();
            }
          }
          return p;
        };
        Glyph.prototype.getLayers = function(font) {
          if (!font) {
            throw new Error("The font object is required to read the colr/cpal tables in order to get the layers.");
          }
          return font.layers.get(this.index);
        };
        Glyph.prototype.getSvgImage = function(font) {
          if (!font) {
            throw new Error("The font object is required to read the svg table in order to get the image.");
          }
          return font.svgImages.get(this.index);
        };
        Glyph.prototype.getContours = function(transformedPoints = null) {
          if (this.points === void 0 && !transformedPoints) {
            return [];
          }
          const contours = [];
          let currentContour = [];
          let points = transformedPoints ? transformedPoints : this.points;
          for (let i = 0; i < points.length; i += 1) {
            const pt = points[i];
            currentContour.push(pt);
            if (pt.lastPointOfContour) {
              contours.push(currentContour);
              currentContour = [];
            }
          }
          check_default.argument(currentContour.length === 0, "There are still points left in the current contour.");
          return contours;
        };
        Glyph.prototype.getMetrics = function() {
          const commands = this.path.commands;
          const xCoords = [];
          const yCoords = [];
          for (let i = 0; i < commands.length; i += 1) {
            const cmd = commands[i];
            if (cmd.type !== "Z") {
              xCoords.push(cmd.x);
              yCoords.push(cmd.y);
            }
            if (cmd.type === "Q" || cmd.type === "C") {
              xCoords.push(cmd.x1);
              yCoords.push(cmd.y1);
            }
            if (cmd.type === "C") {
              xCoords.push(cmd.x2);
              yCoords.push(cmd.y2);
            }
          }
          const metrics = {
            xMin: Math.min.apply(null, xCoords),
            yMin: Math.min.apply(null, yCoords),
            xMax: Math.max.apply(null, xCoords),
            yMax: Math.max.apply(null, yCoords),
            leftSideBearing: this.leftSideBearing
          };
          if (!isFinite(metrics.xMin)) {
            metrics.xMin = 0;
          }
          if (!isFinite(metrics.xMax)) {
            metrics.xMax = this.advanceWidth;
          }
          if (!isFinite(metrics.yMin)) {
            metrics.yMin = 0;
          }
          if (!isFinite(metrics.yMax)) {
            metrics.yMax = 0;
          }
          metrics.rightSideBearing = this.advanceWidth - metrics.leftSideBearing - (metrics.xMax - metrics.xMin);
          return metrics;
        };
        Glyph.prototype.draw = function(ctx, x, y, fontSize, options, font) {
          options = Object.assign({}, font && font.defaultRenderOptions, options);
          const path = this.getPath(x, y, fontSize, options, font);
          path.draw(ctx);
        };
        Glyph.prototype.drawPoints = function(ctx, x, y, fontSize, options, font) {
          options = Object.assign({}, font && font.defaultRenderOptions, options);
          if (options.drawLayers) {
            const layers = this.getLayers(font);
            if (layers && layers.length) {
              for (let l = 0; l < layers.length; l += 1) {
                if (layers[l].glyph.index !== this.index) {
                  this.drawPoints.call(layers[l].glyph, ctx, x, y, fontSize);
                }
              }
              return;
            }
          }
          function drawCircles(l, x2, y2, scale2) {
            ctx.beginPath();
            for (let j = 0; j < l.length; j += 1) {
              ctx.moveTo(x2 + l[j].x * scale2, y2 + l[j].y * scale2);
              ctx.arc(x2 + l[j].x * scale2, y2 + l[j].y * scale2, 2, 0, Math.PI * 2, false);
            }
            ctx.fill();
          }
          x = x !== void 0 ? x : 0;
          y = y !== void 0 ? y : 0;
          fontSize = fontSize !== void 0 ? fontSize : 24;
          const scale = 1 / this.path.unitsPerEm * fontSize;
          const blueCircles = [];
          const redCircles = [];
          const path = this.path;
          let commands = path.commands;
          if (font && font.variation) {
            commands = font.variation.getTransform(this, options.variation).path.commands;
          }
          for (let i = 0; i < commands.length; i += 1) {
            const cmd = commands[i];
            if (cmd.x !== void 0) {
              blueCircles.push({ x: cmd.x, y: -cmd.y });
            }
            if (cmd.x1 !== void 0) {
              redCircles.push({ x: cmd.x1, y: -cmd.y1 });
            }
            if (cmd.x2 !== void 0) {
              redCircles.push({ x: cmd.x2, y: -cmd.y2 });
            }
          }
          ctx.fillStyle = "blue";
          drawCircles(blueCircles, x, y, scale);
          ctx.fillStyle = "red";
          drawCircles(redCircles, x, y, scale);
        };
        Glyph.prototype.drawMetrics = function(ctx, x, y, fontSize) {
          let scale;
          x = x !== void 0 ? x : 0;
          y = y !== void 0 ? y : 0;
          fontSize = fontSize !== void 0 ? fontSize : 24;
          scale = 1 / this.path.unitsPerEm * fontSize;
          ctx.lineWidth = 1;
          ctx.strokeStyle = "black";
          draw_default.line(ctx, x, -1e4, x, 1e4);
          draw_default.line(ctx, -1e4, y, 1e4, y);
          const xMin = this.xMin || 0;
          let yMin = this.yMin || 0;
          const xMax = this.xMax || 0;
          let yMax = this.yMax || 0;
          const advanceWidth = this.advanceWidth || 0;
          ctx.strokeStyle = "blue";
          draw_default.line(ctx, x + xMin * scale, -1e4, x + xMin * scale, 1e4);
          draw_default.line(ctx, x + xMax * scale, -1e4, x + xMax * scale, 1e4);
          draw_default.line(ctx, -1e4, y + -yMin * scale, 1e4, y + -yMin * scale);
          draw_default.line(ctx, -1e4, y + -yMax * scale, 1e4, y + -yMax * scale);
          ctx.strokeStyle = "green";
          draw_default.line(ctx, x + advanceWidth * scale, -1e4, x + advanceWidth * scale, 1e4);
        };
        Glyph.prototype.toPathData = function(options, font) {
          options = Object.assign({}, { variation: font && font.defaultRenderOptions.variation }, options);
          let useGlyph = this;
          if (font && font.variation) {
            useGlyph = font.variation.getTransform(this, options.variation);
          }
          let usePath = useGlyph.points && options.pointsTransform ? options.pointsTransform(useGlyph.points) : useGlyph.path;
          if (options.pathTransform) {
            usePath = options.pathTransform(usePath);
          }
          return usePath.toPathData(options);
        };
        Glyph.prototype.fromSVG = function(pathData, options = {}) {
          return this.path.fromSVG(pathData, options);
        };
        Glyph.prototype.toSVG = function(options, font) {
          const pathData = this.toPathData.apply(this, [options, font]);
          return this.path.toSVG(options, pathData);
        };
        Glyph.prototype.toDOMElement = function(options, font) {
          options = Object.assign({}, { variation: font && font.defaultRenderOptions.variation }, options);
          let usePath = this.path;
          if (font && font.variation) {
            usePath = font.variation.getTransform(this, options.variation).path;
          }
          return usePath.toDOMElement(options);
        };
        var glyph_default = Glyph;
        function defineDependentProperty(glyph, externalName, internalName) {
          Object.defineProperty(glyph, externalName, {
            get: function() {
              typeof glyph[internalName] === "undefined" && glyph.path;
              return glyph[internalName];
            },
            set: function(newValue) {
              glyph[internalName] = newValue;
            },
            enumerable: true,
            configurable: true
          });
        }
        function GlyphSet(font, glyphs) {
          this.font = font;
          this.glyphs = {};
          if (Array.isArray(glyphs)) {
            for (let i = 0; i < glyphs.length; i++) {
              const glyph = glyphs[i];
              glyph.path.unitsPerEm = font.unitsPerEm;
              this.glyphs[i] = glyph;
            }
          }
          this.length = glyphs && glyphs.length || 0;
        }
        if (typeof Symbol !== "undefined" && Symbol.iterator) {
          GlyphSet.prototype[Symbol.iterator] = function() {
            let n = -1;
            return {
              next: function() {
                n++;
                const done = n >= this.length - 1;
                return { value: this.get(n), done };
              }.bind(this)
            };
          };
        }
        GlyphSet.prototype.get = function(index) {
          if (this.font._push && this.glyphs[index] === void 0) {
            this.font._push(index);
            if (typeof this.glyphs[index] === "function") {
              this.glyphs[index] = this.glyphs[index]();
            }
            let glyph = this.glyphs[index];
            let unicodeObj = this.font._IndexToUnicodeMap[index];
            if (unicodeObj) {
              for (let j = 0; j < unicodeObj.unicodes.length; j++)
                glyph.addUnicode(unicodeObj.unicodes[j]);
            }
            if (this.font.cffEncoding) {
              glyph.name = this.font.cffEncoding.charset[index];
            } else if (this.font.glyphNames.names) {
              glyph.name = this.font.glyphNames.glyphIndexToName(index);
            }
            this.glyphs[index].advanceWidth = this.font._hmtxTableData[index].advanceWidth;
            this.glyphs[index].leftSideBearing = this.font._hmtxTableData[index].leftSideBearing;
          } else {
            if (typeof this.glyphs[index] === "function") {
              this.glyphs[index] = this.glyphs[index]();
            }
          }
          return this.glyphs[index];
        };
        GlyphSet.prototype.push = function(index, loader) {
          this.glyphs[index] = loader;
          this.length++;
        };
        function glyphLoader(font, index) {
          return new glyph_default({ index, font });
        }
        function ttfGlyphLoader(font, index, parseGlyph2, data2, position, buildPath2) {
          return function() {
            const glyph = new glyph_default({ index, font });
            glyph.path = function() {
              parseGlyph2(glyph, data2, position);
              const path = buildPath2(font.glyphs, glyph);
              path.unitsPerEm = font.unitsPerEm;
              return path;
            };
            defineDependentProperty(glyph, "numberOfContours", "_numberOfContours");
            defineDependentProperty(glyph, "xMin", "_xMin");
            defineDependentProperty(glyph, "xMax", "_xMax");
            defineDependentProperty(glyph, "yMin", "_yMin");
            defineDependentProperty(glyph, "yMax", "_yMax");
            defineDependentProperty(glyph, "points", "_points");
            return glyph;
          };
        }
        function cffGlyphLoader(font, index, parseCFFCharstring2, charstring, version) {
          return function() {
            const glyph = new glyph_default({ index, font });
            glyph.path = function() {
              const path = parseCFFCharstring2(font, glyph, charstring, version);
              path.unitsPerEm = font.unitsPerEm;
              return path;
            };
            return glyph;
          };
        }
        var glyphset_default = { GlyphSet, glyphLoader, ttfGlyphLoader, cffGlyphLoader };
        function equals(a, b) {
          if (a === b) {
            return true;
          } else if (Array.isArray(a) && Array.isArray(b)) {
            if (a.length !== b.length) {
              return false;
            }
            for (let i = 0; i < a.length; i += 1) {
              if (!equals(a[i], b[i])) {
                return false;
              }
            }
            return true;
          } else {
            return false;
          }
        }
        var MAX_CALL_DEPTH = 10;
        function calcCFFSubroutineBias(subrs) {
          let bias;
          if (subrs.length < 1240) {
            bias = 107;
          } else if (subrs.length < 33900) {
            bias = 1131;
          } else {
            bias = 32768;
          }
          return bias;
        }
        function parseCFFIndex(data2, start, conversionFn, version) {
          const offsets2 = [];
          const objects = [];
          const count = version > 1 ? parse_default.getULong(data2, start) : parse_default.getCard16(data2, start);
          const countLength = version > 1 ? 4 : 2;
          let objectOffset;
          let endOffset;
          if (count !== 0) {
            const offsetSize = parse_default.getByte(data2, start + countLength);
            objectOffset = start + (count + 1) * offsetSize + countLength;
            let pos = start + countLength + 1;
            for (let i = 0; i < count + 1; i += 1) {
              offsets2.push(parse_default.getOffset(data2, pos, offsetSize));
              pos += offsetSize;
            }
            endOffset = objectOffset + offsets2[count];
          } else {
            endOffset = start + countLength;
          }
          for (let i = 0; i < offsets2.length - 1; i += 1) {
            let value = parse_default.getBytes(data2, objectOffset + offsets2[i], objectOffset + offsets2[i + 1]);
            if (conversionFn) {
              value = conversionFn(value, data2, start, version);
            }
            objects.push(value);
          }
          return { objects, startOffset: start, endOffset };
        }
        function parseCFFIndexLowMemory(data2, start, version) {
          const offsets2 = [];
          const count = version > 1 ? parse_default.getULong(data2, start) : parse_default.getCard16(data2, start);
          const countLength = version > 1 ? 4 : 2;
          let objectOffset;
          let endOffset;
          if (count !== 0) {
            const offsetSize = parse_default.getByte(data2, start + countLength);
            objectOffset = start + (count + 1) * offsetSize + countLength;
            let pos = start + countLength + 1;
            for (let i = 0; i < count + 1; i += 1) {
              offsets2.push(parse_default.getOffset(data2, pos, offsetSize));
              pos += offsetSize;
            }
            endOffset = objectOffset + offsets2[count];
          } else {
            endOffset = start + countLength;
          }
          return { offsets: offsets2, startOffset: start, endOffset };
        }
        function getCffIndexObject(i, offsets2, data2, start, conversionFn, version) {
          const count = version > 1 ? parse_default.getULong(data2, start) : parse_default.getCard16(data2, start);
          const countLength = version > 1 ? 4 : 2;
          let objectOffset = 0;
          if (count !== 0) {
            const offsetSize = parse_default.getByte(data2, start + countLength);
            objectOffset = start + (count + 1) * offsetSize + countLength;
          }
          let value = parse_default.getBytes(data2, objectOffset + offsets2[i], objectOffset + offsets2[i + 1]);
          if (conversionFn) {
            value = conversionFn(value);
          }
          return value;
        }
        function parseFloatOperand(parser) {
          let s = "";
          const eof = 15;
          const lookup = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "E", "E-", null, "-"];
          for (; ; ) {
            const b = parser.parseByte();
            const n1 = b >> 4;
            const n2 = b & 15;
            if (n1 === eof) {
              break;
            }
            s += lookup[n1];
            if (n2 === eof) {
              break;
            }
            s += lookup[n2];
          }
          return parseFloat(s);
        }
        function parseOperand(parser, b0) {
          let b1;
          let b2;
          let b3;
          let b4;
          if (b0 === 28) {
            b1 = parser.parseByte();
            b2 = parser.parseByte();
            return b1 << 8 | b2;
          }
          if (b0 === 29) {
            b1 = parser.parseByte();
            b2 = parser.parseByte();
            b3 = parser.parseByte();
            b4 = parser.parseByte();
            return b1 << 24 | b2 << 16 | b3 << 8 | b4;
          }
          if (b0 === 30) {
            return parseFloatOperand(parser);
          }
          if (b0 >= 32 && b0 <= 246) {
            return b0 - 139;
          }
          if (b0 >= 247 && b0 <= 250) {
            b1 = parser.parseByte();
            return (b0 - 247) * 256 + b1 + 108;
          }
          if (b0 >= 251 && b0 <= 254) {
            b1 = parser.parseByte();
            return -(b0 - 251) * 256 - b1 - 108;
          }
          throw new Error("Invalid b0 " + b0);
        }
        function entriesToObject(entries) {
          const o = {};
          for (let i = 0; i < entries.length; i += 1) {
            const key = entries[i][0];
            const values = entries[i][1];
            let value;
            if (values.length === 1) {
              value = values[0];
            } else {
              value = values;
            }
            if (Object.prototype.hasOwnProperty.call(o, key) && !isNaN(o[key])) {
              throw new Error("Object " + o + " already has key " + key);
            }
            o[key] = value;
          }
          return o;
        }
        function parseCFFDict(data2, start, size, version) {
          start = start !== void 0 ? start : 0;
          const parser = new parse_default.Parser(data2, start);
          const entries = [];
          let operands = [];
          size = size !== void 0 ? size : data2.byteLength;
          let operandsStart = version < 2 ? 22 : 28;
          while (parser.relativeOffset < size) {
            let op = parser.parseByte();
            if (op < operandsStart) {
              if (op === 12) {
                op = 1200 + parser.parseByte();
              }
              if (version > 1 && op === 23) {
                parseBlend(operands);
                continue;
              }
              entries.push([op, operands]);
              operands = [];
            } else {
              operands.push(parseOperand(parser, op, version));
            }
          }
          return entriesToObject(entries);
        }
        function getCFFString(strings, index) {
          if (index <= 390) {
            index = cffStandardStrings[index];
          } else if (strings) {
            index = strings[index - 391];
          } else {
            index = void 0;
          }
          return index;
        }
        function interpretDict(dict, meta, strings) {
          const newDict = {};
          let value;
          for (let i = 0; i < meta.length; i += 1) {
            const m = meta[i];
            if (Array.isArray(m.type)) {
              const values = [];
              values.length = m.type.length;
              for (let j = 0; j < m.type.length; j++) {
                value = dict[m.op] !== void 0 ? dict[m.op][j] : void 0;
                if (value === void 0) {
                  value = m.value !== void 0 && m.value[j] !== void 0 ? m.value[j] : null;
                }
                if (m.type[j] === "SID") {
                  value = getCFFString(strings, value);
                }
                values[j] = value;
              }
              newDict[m.name] = values;
            } else {
              value = dict[m.op];
              if (value === void 0) {
                value = m.value !== void 0 ? m.value : null;
              }
              if (m.type === "SID") {
                value = getCFFString(strings, value);
              }
              newDict[m.name] = value;
            }
          }
          return newDict;
        }
        function parseCFFHeader(data2, start) {
          const header = {};
          header.formatMajor = parse_default.getCard8(data2, start);
          header.formatMinor = parse_default.getCard8(data2, start + 1);
          if (header.formatMajor > 2) {
            throw new Error(`Unsupported CFF table version ${header.formatMajor}.${header.formatMinor}`);
          }
          header.size = parse_default.getCard8(data2, start + 2);
          if (header.formatMajor < 2) {
            header.offsetSize = parse_default.getCard8(data2, start + 3);
            header.startOffset = start;
            header.endOffset = start + 4;
          } else {
            header.topDictLength = parse_default.getCard16(data2, start + 3);
            header.endOffset = start + 8;
          }
          return header;
        }
        var TOP_DICT_META = [
          { name: "version", op: 0, type: "SID" },
          { name: "notice", op: 1, type: "SID" },
          { name: "copyright", op: 1200, type: "SID" },
          { name: "fullName", op: 2, type: "SID" },
          { name: "familyName", op: 3, type: "SID" },
          { name: "weight", op: 4, type: "SID" },
          { name: "isFixedPitch", op: 1201, type: "number", value: 0 },
          { name: "italicAngle", op: 1202, type: "number", value: 0 },
          { name: "underlinePosition", op: 1203, type: "number", value: -100 },
          { name: "underlineThickness", op: 1204, type: "number", value: 50 },
          { name: "paintType", op: 1205, type: "number", value: 0 },
          { name: "charstringType", op: 1206, type: "number", value: 2 },
          {
            name: "fontMatrix",
            op: 1207,
            type: ["real", "real", "real", "real", "real", "real"],
            value: [1e-3, 0, 0, 1e-3, 0, 0]
          },
          { name: "uniqueId", op: 13, type: "number" },
          { name: "fontBBox", op: 5, type: ["number", "number", "number", "number"], value: [0, 0, 0, 0] },
          { name: "strokeWidth", op: 1208, type: "number", value: 0 },
          { name: "xuid", op: 14, type: [], value: null },
          { name: "charset", op: 15, type: "offset", value: 0 },
          { name: "encoding", op: 16, type: "offset", value: 0 },
          { name: "charStrings", op: 17, type: "offset", value: 0 },
          { name: "private", op: 18, type: ["number", "offset"], value: [0, 0] },
          { name: "ros", op: 1230, type: ["SID", "SID", "number"] },
          { name: "cidFontVersion", op: 1231, type: "number", value: 0 },
          { name: "cidFontRevision", op: 1232, type: "number", value: 0 },
          { name: "cidFontType", op: 1233, type: "number", value: 0 },
          { name: "cidCount", op: 1234, type: "number", value: 8720 },
          { name: "uidBase", op: 1235, type: "number" },
          { name: "fdArray", op: 1236, type: "offset" },
          { name: "fdSelect", op: 1237, type: "offset" },
          { name: "fontName", op: 1238, type: "SID" }
        ];
        var TOP_DICT_META_CFF2 = [
          {
            name: "fontMatrix",
            op: 1207,
            type: ["real", "real", "real", "real", "real", "real"],
            value: [1e-3, 0, 0, 1e-3, 0, 0]
          },
          { name: "charStrings", op: 17, type: "offset" },
          { name: "fdArray", op: 1236, type: "offset" },
          { name: "fdSelect", op: 1237, type: "offset" },
          { name: "vstore", op: 24, type: "offset" }
        ];
        var PRIVATE_DICT_META = [
          { name: "subrs", op: 19, type: "offset", value: 0 },
          { name: "defaultWidthX", op: 20, type: "number", value: 0 },
          { name: "nominalWidthX", op: 21, type: "number", value: 0 }
        ];
        var PRIVATE_DICT_META_CFF2 = [
          { name: "blueValues", op: 6, type: "delta" },
          { name: "otherBlues", op: 7, type: "delta" },
          { name: "familyBlues", op: 7, type: "delta" },
          { name: "familyBlues", op: 8, type: "delta" },
          { name: "familyOtherBlues", op: 9, type: "delta" },
          { name: "blueScale", op: 1209, type: "number", value: 0.039625 },
          { name: "blueShift", op: 1210, type: "number", value: 7 },
          { name: "blueFuzz", op: 1211, type: "number", value: 1 },
          { name: "stdHW", op: 10, type: "number" },
          { name: "stdVW", op: 11, type: "number" },
          { name: "stemSnapH", op: 1212, type: "number" },
          { name: "stemSnapV", op: 1213, type: "number" },
          { name: "languageGroup", op: 1217, type: "number", value: 0 },
          { name: "expansionFactor", op: 1218, type: "number", value: 0.06 },
          { name: "vsindex", op: 22, type: "number", value: 0 },
          { name: "subrs", op: 19, type: "offset" }
        ];
        var FONT_DICT_META = [
          { name: "private", op: 18, type: ["number", "offset"], value: [0, 0] }
        ];
        function parseCFFTopDict(data2, start, strings, version) {
          const dict = parseCFFDict(data2, start, data2.byteLength, version);
          return interpretDict(dict, version > 1 ? TOP_DICT_META_CFF2 : TOP_DICT_META, strings);
        }
        function parseCFFPrivateDict(data2, start, size, strings, version) {
          const dict = parseCFFDict(data2, start, size, version);
          return interpretDict(dict, version > 1 ? PRIVATE_DICT_META_CFF2 : PRIVATE_DICT_META, strings);
        }
        function parseFontDict(data2, start, version) {
          const dict = parseCFFDict(data2, start, void 0, version);
          return interpretDict(dict, FONT_DICT_META);
        }
        function gatherCFF2FontDicts(data2, start, fdArray) {
          const fontDictArray = [];
          for (let i = 0; i < fdArray.length; i++) {
            const fontDictData = new DataView(new Uint8Array(fdArray[i]).buffer);
            const fontDict = parseFontDict(fontDictData, 0, 2);
            const privateSize = fontDict.private[0];
            const privateOffset = fontDict.private[1];
            if (privateSize !== 0 && privateOffset !== 0) {
              const privateDict = parseCFFPrivateDict(data2, privateOffset + start, privateSize, [], 2);
              if (privateDict.subrs) {
                const subrOffset = privateOffset + privateDict.subrs;
                const subrIndex = parseCFFIndex(data2, subrOffset + start, void 0, 2);
                fontDict._subrs = subrIndex.objects;
                fontDict._subrsBias = calcCFFSubroutineBias(fontDict._subrs);
              }
              fontDict._privateDict = privateDict;
            }
            fontDictArray.push(fontDict);
          }
          return fontDictArray;
        }
        function gatherCFFTopDicts(data2, start, cffIndex, strings, version) {
          const topDictArray = [];
          for (let iTopDict = 0; iTopDict < cffIndex.length; iTopDict += 1) {
            const topDictData = new DataView(new Uint8Array(cffIndex[iTopDict]).buffer);
            const topDict = parseCFFTopDict(topDictData, 0, strings, version);
            topDict._subrs = [];
            topDict._subrsBias = 0;
            topDict._defaultWidthX = 0;
            topDict._nominalWidthX = 0;
            const privateSize = version < 2 ? topDict.private[0] : 0;
            const privateOffset = version < 2 ? topDict.private[1] : 0;
            if (privateSize !== 0 && privateOffset !== 0) {
              const privateDict = parseCFFPrivateDict(data2, privateOffset + start, privateSize, strings, version);
              topDict._defaultWidthX = privateDict.defaultWidthX;
              topDict._nominalWidthX = privateDict.nominalWidthX;
              if (privateDict.subrs !== 0) {
                const subrOffset = privateOffset + privateDict.subrs;
                const subrIndex = parseCFFIndex(data2, subrOffset + start, void 0, version);
                topDict._subrs = subrIndex.objects;
                topDict._subrsBias = calcCFFSubroutineBias(topDict._subrs);
              }
              topDict._privateDict = privateDict;
            }
            topDictArray.push(topDict);
          }
          return topDictArray;
        }
        function parseCFFCharset(data2, start, nGlyphs, strings, isCIDFont) {
          let sid;
          let count;
          const parser = new parse_default.Parser(data2, start);
          nGlyphs -= 1;
          const charset = [".notdef"];
          const format = parser.parseCard8();
          if (format === 0) {
            for (let i = 0; i < nGlyphs; i += 1) {
              sid = parser.parseSID();
              if (isCIDFont) {
                charset.push(sid);
              } else {
                charset.push(getCFFString(strings, sid) || sid);
              }
            }
          } else if (format === 1) {
            while (charset.length <= nGlyphs) {
              sid = parser.parseSID();
              count = parser.parseCard8();
              for (let i = 0; i <= count; i += 1) {
                if (isCIDFont) {
                  charset.push("cid" + ("00000" + sid).slice(-5));
                } else {
                  charset.push(getCFFString(strings, sid) || sid);
                }
                sid += 1;
              }
            }
          } else if (format === 2) {
            while (charset.length <= nGlyphs) {
              sid = parser.parseSID();
              count = parser.parseCard16();
              for (let i = 0; i <= count; i += 1) {
                if (isCIDFont) {
                  charset.push("cid" + ("00000" + sid).slice(-5));
                } else {
                  charset.push(getCFFString(strings, sid) || sid);
                }
                sid += 1;
              }
            }
          } else {
            throw new Error("Unknown charset format " + format);
          }
          return charset;
        }
        function parseCFFEncoding(data2, start) {
          let code;
          const encoding = {};
          const parser = new parse_default.Parser(data2, start);
          const format = parser.parseCard8();
          if (format === 0) {
            const nCodes = parser.parseCard8();
            for (let i = 0; i < nCodes; i += 1) {
              code = parser.parseCard8();
              encoding[code] = i;
            }
          } else if (format === 1) {
            const nRanges = parser.parseCard8();
            code = 1;
            for (let i = 0; i < nRanges; i += 1) {
              const first = parser.parseCard8();
              const nLeft = parser.parseCard8();
              for (let j = first; j <= first + nLeft; j += 1) {
                encoding[j] = code;
                code += 1;
              }
            }
          } else {
            throw new Error("Unknown encoding format " + format);
          }
          return encoding;
        }
        function parseBlend(operands) {
          let numberOfBlends = operands.pop();
          while (operands.length > numberOfBlends) {
            operands.pop();
          }
        }
        function applyPaintType(font, path) {
          const paintType = font.tables.cff && font.tables.cff.topDict && font.tables.cff.topDict.paintType || 0;
          if (paintType === 2) {
            path.fill = null;
            path.stroke = "black";
            path.strokeWidth = font.tables.cff.topDict.strokeWidth || 0;
          }
          return paintType;
        }
        function parseCFFCharstring(font, glyph, code, version, coords) {
          let c1x;
          let c1y;
          let c2x;
          let c2y;
          const p = new path_default();
          const stack = [];
          let nStems = 0;
          let haveWidth = false;
          let open = false;
          let x = 0;
          let y = 0;
          let subrs;
          let subrsBias;
          let defaultWidthX;
          let nominalWidthX;
          let vsindex = 0;
          let vstore = [];
          let blendVector;
          let callDepth = 0;
          const cffTable = font.tables.cff2 || font.tables.cff;
          defaultWidthX = cffTable.topDict._defaultWidthX;
          nominalWidthX = cffTable.topDict._nominalWidthX;
          coords = coords || font.variation && font.variation.get();
          if (!glyph.getBlendPath) {
            glyph.getBlendPath = function(variationCoords) {
              return parseCFFCharstring(font, glyph, code, version, variationCoords);
            };
          }
          if (font.isCIDFont || version > 1) {
            const fdIndex = cffTable.topDict._fdSelect ? cffTable.topDict._fdSelect[glyph.index] : 0;
            const fdDict = cffTable.topDict._fdArray[fdIndex];
            subrs = fdDict._subrs;
            subrsBias = fdDict._subrsBias;
            if (version > 1) {
              vstore = cffTable.topDict._vstore.itemVariationStore;
              vsindex = fdDict._privateDict.vsindex;
            } else {
              defaultWidthX = fdDict._defaultWidthX;
              nominalWidthX = fdDict._nominalWidthX;
            }
          } else {
            subrs = cffTable.topDict._subrs;
            subrsBias = cffTable.topDict._subrsBias;
          }
          const paintType = applyPaintType(font, p);
          let width = defaultWidthX;
          function newContour(x2, y2) {
            if (open && paintType !== 2) {
              p.closePath();
            }
            p.moveTo(x2, y2);
            open = true;
          }
          function parseStems() {
            let hasWidthArg;
            hasWidthArg = (stack.length & 1) !== 0;
            if (hasWidthArg && !haveWidth) {
              width = stack.shift() + nominalWidthX;
            }
            nStems += stack.length >> 1;
            stack.length = 0;
            haveWidth = true;
          }
          function parse(code2) {
            let b1;
            let b2;
            let b3;
            let b4;
            let codeIndex;
            let subrCode;
            let jpx;
            let jpy;
            let c3x;
            let c3y;
            let c4x;
            let c4y;
            let i = 0;
            while (i < code2.length) {
              let v = code2[i];
              i += 1;
              switch (v) {
                case 1:
                  parseStems();
                  break;
                case 3:
                  parseStems();
                  break;
                case 4:
                  if (stack.length > 1 && !haveWidth) {
                    width = stack.shift() + nominalWidthX;
                    haveWidth = true;
                  }
                  y += stack.pop();
                  newContour(x, y);
                  break;
                case 5:
                  while (stack.length > 0) {
                    x += stack.shift();
                    y += stack.shift();
                    p.lineTo(x, y);
                  }
                  break;
                case 6:
                  while (stack.length > 0) {
                    x += stack.shift();
                    p.lineTo(x, y);
                    if (stack.length === 0) {
                      break;
                    }
                    y += stack.shift();
                    p.lineTo(x, y);
                  }
                  break;
                case 7:
                  while (stack.length > 0) {
                    y += stack.shift();
                    p.lineTo(x, y);
                    if (stack.length === 0) {
                      break;
                    }
                    x += stack.shift();
                    p.lineTo(x, y);
                  }
                  break;
                case 8:
                  while (stack.length > 0) {
                    c1x = x + stack.shift();
                    c1y = y + stack.shift();
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    x = c2x + stack.shift();
                    y = c2y + stack.shift();
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                  }
                  break;
                case 10:
                  codeIndex = stack.pop() + subrsBias;
                  subrCode = subrs[codeIndex];
                  if (subrCode) {
                    if (callDepth >= MAX_CALL_DEPTH) {
                      console.warn("CFF charstring subroutine call depth exceeded, skipping callsubr");
                      break;
                    }
                    callDepth++;
                    parse(subrCode);
                    callDepth--;
                  }
                  break;
                case 11:
                  if (version > 1) {
                    console.error("CFF CharString operator return (11) is not supported in CFF2");
                    break;
                  }
                  return;
                case 12:
                  v = code2[i];
                  i += 1;
                  switch (v) {
                    case 35:
                      c1x = x + stack.shift();
                      c1y = y + stack.shift();
                      c2x = c1x + stack.shift();
                      c2y = c1y + stack.shift();
                      jpx = c2x + stack.shift();
                      jpy = c2y + stack.shift();
                      c3x = jpx + stack.shift();
                      c3y = jpy + stack.shift();
                      c4x = c3x + stack.shift();
                      c4y = c3y + stack.shift();
                      x = c4x + stack.shift();
                      y = c4y + stack.shift();
                      stack.shift();
                      p.curveTo(c1x, c1y, c2x, c2y, jpx, jpy);
                      p.curveTo(c3x, c3y, c4x, c4y, x, y);
                      break;
                    case 34:
                      c1x = x + stack.shift();
                      c1y = y;
                      c2x = c1x + stack.shift();
                      c2y = c1y + stack.shift();
                      jpx = c2x + stack.shift();
                      jpy = c2y;
                      c3x = jpx + stack.shift();
                      c3y = c2y;
                      c4x = c3x + stack.shift();
                      c4y = y;
                      x = c4x + stack.shift();
                      p.curveTo(c1x, c1y, c2x, c2y, jpx, jpy);
                      p.curveTo(c3x, c3y, c4x, c4y, x, y);
                      break;
                    case 36:
                      c1x = x + stack.shift();
                      c1y = y + stack.shift();
                      c2x = c1x + stack.shift();
                      c2y = c1y + stack.shift();
                      jpx = c2x + stack.shift();
                      jpy = c2y;
                      c3x = jpx + stack.shift();
                      c3y = c2y;
                      c4x = c3x + stack.shift();
                      c4y = c3y + stack.shift();
                      x = c4x + stack.shift();
                      p.curveTo(c1x, c1y, c2x, c2y, jpx, jpy);
                      p.curveTo(c3x, c3y, c4x, c4y, x, y);
                      break;
                    case 37:
                      c1x = x + stack.shift();
                      c1y = y + stack.shift();
                      c2x = c1x + stack.shift();
                      c2y = c1y + stack.shift();
                      jpx = c2x + stack.shift();
                      jpy = c2y + stack.shift();
                      c3x = jpx + stack.shift();
                      c3y = jpy + stack.shift();
                      c4x = c3x + stack.shift();
                      c4y = c3y + stack.shift();
                      if (Math.abs(c4x - x) > Math.abs(c4y - y)) {
                        x = c4x + stack.shift();
                      } else {
                        y = c4y + stack.shift();
                      }
                      p.curveTo(c1x, c1y, c2x, c2y, jpx, jpy);
                      p.curveTo(c3x, c3y, c4x, c4y, x, y);
                      break;
                    default:
                      console.log("Glyph " + glyph.index + ": unknown operator 1200" + v);
                      stack.length = 0;
                  }
                  break;
                case 14:
                  if (version > 1) {
                    console.error("CFF CharString operator endchar (14) is not supported in CFF2");
                    break;
                  }
                  if (stack.length >= 4) {
                    const acharName = cffStandardEncoding[stack.pop()];
                    const bcharName = cffStandardEncoding[stack.pop()];
                    const ady = stack.pop();
                    const adx = stack.pop();
                    if (acharName && bcharName) {
                      glyph.isComposite = true;
                      glyph.components = [];
                      const acharGlyphIndex = font.cffEncoding.charset.indexOf(acharName);
                      const bcharGlyphIndex = font.cffEncoding.charset.indexOf(bcharName);
                      glyph.components.push({
                        glyphIndex: bcharGlyphIndex,
                        dx: 0,
                        dy: 0
                      });
                      glyph.components.push({
                        glyphIndex: acharGlyphIndex,
                        dx: adx,
                        dy: ady
                      });
                      p.extend(font.glyphs.get(bcharGlyphIndex).path);
                      const acharGlyph = font.glyphs.get(acharGlyphIndex);
                      const shiftedCommands = JSON.parse(JSON.stringify(acharGlyph.path.commands));
                      for (let i2 = 0; i2 < shiftedCommands.length; i2 += 1) {
                        const cmd = shiftedCommands[i2];
                        if (cmd.type !== "Z") {
                          cmd.x += adx;
                          cmd.y += ady;
                        }
                        if (cmd.type === "Q" || cmd.type === "C") {
                          cmd.x1 += adx;
                          cmd.y1 += ady;
                        }
                        if (cmd.type === "C") {
                          cmd.x2 += adx;
                          cmd.y2 += ady;
                        }
                      }
                      p.extend(shiftedCommands);
                    }
                  } else if (stack.length > 0 && !haveWidth) {
                    width = stack.shift() + nominalWidthX;
                    haveWidth = true;
                  }
                  if (open && paintType !== 2) {
                    p.closePath();
                    open = false;
                  }
                  break;
                case 15:
                  if (version < 2) {
                    console.error("CFF2 CharString operator vsindex (15) is not supported in CFF");
                    break;
                  }
                  vsindex = stack.pop();
                  break;
                case 16:
                  if (version < 2) {
                    console.error("CFF2 CharString operator blend (16) is not supported in CFF");
                    break;
                  }
                  if (!blendVector) {
                    blendVector = font.variation && coords && font.variation.process.getBlendVector(vstore, vsindex, coords);
                  }
                  var n = stack.pop();
                  var axisCount = blendVector ? blendVector.length : vstore.itemVariationSubtables[vsindex].regionIndexes.length;
                  var deltaSetCount = n * axisCount;
                  var delta = stack.length - deltaSetCount;
                  var deltaSetIndex = delta - n;
                  if (blendVector) {
                    for (let i2 = 0; i2 < n; i2++) {
                      var sum = stack[deltaSetIndex + i2];
                      for (let j = 0; j < axisCount; j++) {
                        sum += blendVector[j] * stack[delta++];
                      }
                      stack[deltaSetIndex + i2] = sum;
                    }
                  }
                  while (deltaSetCount--) {
                    stack.pop();
                  }
                  break;
                case 18:
                  parseStems();
                  break;
                case 19:
                // hintmask
                case 20:
                  parseStems();
                  i += nStems + 7 >> 3;
                  break;
                case 21:
                  if (stack.length > 2 && !haveWidth) {
                    width = stack.shift() + nominalWidthX;
                    haveWidth = true;
                  }
                  y += stack.pop();
                  x += stack.pop();
                  newContour(x, y);
                  break;
                case 22:
                  if (stack.length > 1 && !haveWidth) {
                    width = stack.shift() + nominalWidthX;
                    haveWidth = true;
                  }
                  x += stack.pop();
                  newContour(x, y);
                  break;
                case 23:
                  parseStems();
                  break;
                case 24:
                  while (stack.length > 2) {
                    c1x = x + stack.shift();
                    c1y = y + stack.shift();
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    x = c2x + stack.shift();
                    y = c2y + stack.shift();
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                  }
                  x += stack.shift();
                  y += stack.shift();
                  p.lineTo(x, y);
                  break;
                case 25:
                  while (stack.length > 6) {
                    x += stack.shift();
                    y += stack.shift();
                    p.lineTo(x, y);
                  }
                  c1x = x + stack.shift();
                  c1y = y + stack.shift();
                  c2x = c1x + stack.shift();
                  c2y = c1y + stack.shift();
                  x = c2x + stack.shift();
                  y = c2y + stack.shift();
                  p.curveTo(c1x, c1y, c2x, c2y, x, y);
                  break;
                case 26:
                  if (stack.length & 1) {
                    x += stack.shift();
                  }
                  while (stack.length > 0) {
                    c1x = x;
                    c1y = y + stack.shift();
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    x = c2x;
                    y = c2y + stack.shift();
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                  }
                  break;
                case 27:
                  if (stack.length & 1) {
                    y += stack.shift();
                  }
                  while (stack.length > 0) {
                    c1x = x + stack.shift();
                    c1y = y;
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    x = c2x + stack.shift();
                    y = c2y;
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                  }
                  break;
                case 28:
                  b1 = code2[i];
                  b2 = code2[i + 1];
                  stack.push((b1 << 24 | b2 << 16) >> 16);
                  i += 2;
                  break;
                case 29:
                  codeIndex = stack.pop() + font.gsubrsBias;
                  subrCode = font.gsubrs[codeIndex];
                  if (subrCode) {
                    if (callDepth >= MAX_CALL_DEPTH) {
                      console.warn("CFF charstring subroutine call depth exceeded, skipping callgsubr");
                      break;
                    }
                    callDepth++;
                    parse(subrCode);
                    callDepth--;
                  }
                  break;
                case 30:
                  while (stack.length > 0) {
                    c1x = x;
                    c1y = y + stack.shift();
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    x = c2x + stack.shift();
                    y = c2y + (stack.length === 1 ? stack.shift() : 0);
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                    if (stack.length === 0) {
                      break;
                    }
                    c1x = x + stack.shift();
                    c1y = y;
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    y = c2y + stack.shift();
                    x = c2x + (stack.length === 1 ? stack.shift() : 0);
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                  }
                  break;
                case 31:
                  while (stack.length > 0) {
                    c1x = x + stack.shift();
                    c1y = y;
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    y = c2y + stack.shift();
                    x = c2x + (stack.length === 1 ? stack.shift() : 0);
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                    if (stack.length === 0) {
                      break;
                    }
                    c1x = x;
                    c1y = y + stack.shift();
                    c2x = c1x + stack.shift();
                    c2y = c1y + stack.shift();
                    x = c2x + stack.shift();
                    y = c2y + (stack.length === 1 ? stack.shift() : 0);
                    p.curveTo(c1x, c1y, c2x, c2y, x, y);
                  }
                  break;
                default:
                  if (v < 32) {
                    console.log("Glyph " + glyph.index + ": unknown operator " + v);
                  } else if (v < 247) {
                    stack.push(v - 139);
                  } else if (v < 251) {
                    b1 = code2[i];
                    i += 1;
                    stack.push((v - 247) * 256 + b1 + 108);
                  } else if (v < 255) {
                    b1 = code2[i];
                    i += 1;
                    stack.push(-(v - 251) * 256 - b1 - 108);
                  } else {
                    b1 = code2[i];
                    b2 = code2[i + 1];
                    b3 = code2[i + 2];
                    b4 = code2[i + 3];
                    i += 4;
                    stack.push((b1 << 24 | b2 << 16 | b3 << 8 | b4) / 65536);
                  }
              }
            }
          }
          parse(code);
          if (font.variation && coords) {
            p.commands = p.commands.map((c) => {
              const keys = Object.keys(c);
              for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (key === "type") continue;
                c[key] = Math.round(c[key]);
              }
              return c;
            });
          }
          if (haveWidth) {
            glyph.advanceWidth = width;
          }
          return p;
        }
        function parseCFFFDSelect(data2, start, nGlyphs, fdArrayCount, version) {
          const fdSelect = [];
          let fdIndex;
          const parser = new parse_default.Parser(data2, start);
          const format = parser.parseCard8();
          if (format === 0) {
            for (let iGid = 0; iGid < nGlyphs; iGid++) {
              fdIndex = parser.parseCard8();
              if (fdIndex >= fdArrayCount) {
                throw new Error("CFF table CID Font FDSelect has bad FD index value " + fdIndex + " (FD count " + fdArrayCount + ")");
              }
              fdSelect.push(fdIndex);
            }
          } else if (format === 3 || version > 1 && format === 4) {
            const nRanges = format === 4 ? parser.parseULong() : parser.parseCard16();
            let first = format === 4 ? parser.parseULong() : parser.parseCard16();
            if (first !== 0) {
              throw new Error(`CFF Table CID Font FDSelect format ${format} range has bad initial GID ${first}`);
            }
            let next;
            for (let iRange = 0; iRange < nRanges; iRange++) {
              fdIndex = format === 4 ? parser.parseUShort() : parser.parseCard8();
              next = format === 4 ? parser.parseULong() : parser.parseCard16();
              if (fdIndex >= fdArrayCount) {
                throw new Error("CFF table CID Font FDSelect has bad FD index value " + fdIndex + " (FD count " + fdArrayCount + ")");
              }
              if (next > nGlyphs) {
                throw new Error(`CFF Table CID Font FDSelect format ${version} range has bad GID ${next}`);
              }
              for (; first < next; first++) {
                fdSelect.push(fdIndex);
              }
              first = next;
            }
            if (next !== nGlyphs) {
              throw new Error("CFF Table CID Font FDSelect format 3 range has bad final (Sentinal) GID " + next);
            }
          } else {
            throw new Error("CFF Table CID Font FDSelect table has unsupported format " + format);
          }
          return fdSelect;
        }
        function parseCFFTable(data2, start, font, opt) {
          let resultTable;
          const header = parseCFFHeader(data2, start);
          if (header.formatMajor === 2) {
            resultTable = font.tables.cff2 = {};
          } else {
            resultTable = font.tables.cff = {};
          }
          const nameIndex = header.formatMajor > 1 ? null : parseCFFIndex(data2, header.endOffset, parse_default.bytesToString);
          const topDictIndex = header.formatMajor > 1 ? null : parseCFFIndex(data2, nameIndex.endOffset);
          const stringIndex = header.formatMajor > 1 ? null : parseCFFIndex(data2, topDictIndex.endOffset, parse_default.bytesToString);
          const globalSubrIndex = parseCFFIndex(data2, header.formatMajor > 1 ? start + header.size + header.topDictLength : stringIndex.endOffset, void 0, header.formatMajor);
          font.gsubrs = globalSubrIndex.objects;
          font.gsubrsBias = calcCFFSubroutineBias(font.gsubrs);
          let topDict;
          if (header.formatMajor > 1) {
            const topDictOffset = start + header.size;
            const topDictData = parse_default.getBytes(data2, topDictOffset, topDictOffset + header.topDictLength);
            topDict = gatherCFFTopDicts(data2, 0, [topDictData], void 0, header.formatMajor)[0];
          } else {
            const topDictArray = gatherCFFTopDicts(data2, start, topDictIndex.objects, stringIndex.objects, header.formatMajor);
            if (topDictArray.length !== 1) {
              throw new Error("CFF table has too many fonts in 'FontSet' - count of fonts NameIndex.length = " + topDictArray.length);
            }
            topDict = topDictArray[0];
          }
          resultTable.topDict = topDict;
          if (topDict._privateDict) {
            font.defaultWidthX = topDict._privateDict.defaultWidthX;
            font.nominalWidthX = topDict._privateDict.nominalWidthX;
          }
          if (header.formatMajor < 2 && topDict.ros[0] !== void 0 && topDict.ros[1] !== void 0) {
            font.isCIDFont = true;
          }
          if (header.formatMajor > 1) {
            let fdArrayIndexOffset = topDict.fdArray;
            let fdSelectOffset = topDict.fdSelect;
            if (!fdArrayIndexOffset) {
              throw new Error("This is a CFF2 font, but FDArray information is missing");
            }
            const fdArrayIndex = parseCFFIndex(data2, start + fdArrayIndexOffset, null, header.formatMajor);
            const fdArray = gatherCFF2FontDicts(data2, start, fdArrayIndex.objects);
            topDict._fdArray = fdArray;
            if (fdSelectOffset) {
              topDict._fdSelect = parseCFFFDSelect(data2, start + fdSelectOffset, font.numGlyphs, fdArray.length, header.formatMajor);
            }
          } else if (font.isCIDFont) {
            let fdArrayOffset = topDict.fdArray;
            let fdSelectOffset = topDict.fdSelect;
            if (fdArrayOffset === 0 || fdSelectOffset === 0) {
              throw new Error("Font is marked as a CID font, but FDArray and/or FDSelect information is missing");
            }
            fdArrayOffset += start;
            const fdArrayIndex = parseCFFIndex(data2, fdArrayOffset);
            const fdArray = gatherCFFTopDicts(data2, start, fdArrayIndex.objects, stringIndex.objects, header.formatMajor);
            topDict._fdArray = fdArray;
            fdSelectOffset += start;
            topDict._fdSelect = parseCFFFDSelect(data2, fdSelectOffset, font.numGlyphs, fdArray.length, header.formatMajor);
          }
          if (header.formatMajor < 2) {
            const privateDictOffset = start + topDict.private[1];
            const privateDict = parseCFFPrivateDict(data2, privateDictOffset, topDict.private[0], stringIndex.objects, header.formatMajor);
            font.defaultWidthX = privateDict.defaultWidthX;
            font.nominalWidthX = privateDict.nominalWidthX;
            if (privateDict.subrs !== 0) {
              const subrOffset = privateDictOffset + privateDict.subrs;
              const subrIndex = parseCFFIndex(data2, subrOffset);
              font.subrs = subrIndex.objects;
              font.subrsBias = calcCFFSubroutineBias(font.subrs);
            } else {
              font.subrs = [];
              font.subrsBias = 0;
            }
          }
          let charStringsIndex;
          if (opt.lowMemory) {
            charStringsIndex = parseCFFIndexLowMemory(data2, start + topDict.charStrings, header.formatMajor);
            font.nGlyphs = charStringsIndex.offsets.length - (header.formatMajor > 1 ? 1 : 0);
          } else {
            charStringsIndex = parseCFFIndex(data2, start + topDict.charStrings, null, header.formatMajor);
            font.nGlyphs = charStringsIndex.objects.length;
          }
          if (header.formatMajor > 1 && font.tables.maxp && font.nGlyphs !== font.tables.maxp.numGlyphs) {
            console.error(`Glyph count in the CFF2 table (${font.nGlyphs}) must correspond to the glyph count in the maxp table (${font.tables.maxp.numGlyphs})`);
          }
          if (header.formatMajor < 2) {
            let charset = [];
            let encoding = [];
            if (topDict.charset === 0) {
              charset = cffISOAdobeStrings;
            } else if (topDict.charset === 1) {
              charset = cffIExpertStrings;
            } else if (topDict.charset === 2) {
              charset = cffExpertSubsetStrings;
            } else {
              charset = parseCFFCharset(data2, start + topDict.charset, font.nGlyphs, stringIndex.objects, font.isCIDFont);
            }
            if (topDict.encoding === 0) {
              encoding = cffStandardEncoding;
            } else if (topDict.encoding === 1) {
              encoding = cffExpertEncoding;
            } else {
              encoding = parseCFFEncoding(data2, start + topDict.encoding);
            }
            font.cffEncoding = new CffEncoding(encoding, charset);
            font.encoding = font.encoding || font.cffEncoding;
          }
          font.glyphs = new glyphset_default.GlyphSet(font);
          if (opt.lowMemory) {
            font._push = function(i) {
              const charString = getCffIndexObject(i, charStringsIndex.offsets, data2, start + topDict.charStrings, void 0, header.formatMajor);
              font.glyphs.push(i, glyphset_default.cffGlyphLoader(font, i, parseCFFCharstring, charString, header.formatMajor));
            };
          } else {
            for (let i = 0; i < font.nGlyphs; i += 1) {
              const charString = charStringsIndex.objects[i];
              font.glyphs.push(i, glyphset_default.cffGlyphLoader(font, i, parseCFFCharstring, charString, header.formatMajor));
            }
          }
          if (topDict.vstore) {
            const p = new parse_default.Parser(data2, start + topDict.vstore);
            topDict._vstore = p.parseVariationStore();
          }
        }
        function encodeString(s, strings) {
          let sid;
          let i = cffStandardStrings.indexOf(s);
          if (i >= 0) {
            sid = i;
          }
          i = strings.indexOf(s);
          if (i >= 0) {
            sid = i + cffStandardStrings.length;
          } else {
            sid = cffStandardStrings.length + strings.length;
            strings.push(s);
          }
          return sid;
        }
        function makeHeader() {
          return new table_default.Record("Header", [
            { name: "major", type: "Card8", value: 1 },
            { name: "minor", type: "Card8", value: 0 },
            { name: "hdrSize", type: "Card8", value: 4 },
            { name: "major", type: "Card8", value: 1 }
          ]);
        }
        function makeNameIndex(fontNames) {
          const t = new table_default.Record("Name INDEX", [
            { name: "names", type: "INDEX", value: [] }
          ]);
          t.names = [];
          for (let i = 0; i < fontNames.length; i += 1) {
            t.names.push({ name: "name_" + i, type: "NAME", value: fontNames[i] });
          }
          return t;
        }
        function makeDict(meta, attrs, strings) {
          const m = {};
          for (let i = 0; i < meta.length; i += 1) {
            const entry = meta[i];
            let value = attrs[entry.name];
            if (value !== void 0 && !equals(value, entry.value)) {
              if (entry.type === "SID") {
                value = encodeString(value, strings);
              }
              m[entry.op] = { name: entry.name, type: entry.type, value };
            }
          }
          return m;
        }
        function makeTopDict(attrs, strings, version) {
          const t = new table_default.Record("Top DICT", [
            { name: "dict", type: "DICT", value: {} }
          ]);
          t.dict = makeDict(version > 1 ? TOP_DICT_META_CFF2 : TOP_DICT_META, attrs, strings);
          return t;
        }
        function makeTopDictIndex(topDict) {
          const t = new table_default.Record("Top DICT INDEX", [
            { name: "topDicts", type: "INDEX", value: [] }
          ]);
          t.topDicts = [{ name: "topDict_0", type: "TABLE", value: topDict }];
          return t;
        }
        function makeStringIndex(strings) {
          const t = new table_default.Record("String INDEX", [
            { name: "strings", type: "INDEX", value: [] }
          ]);
          t.strings = [];
          for (let i = 0; i < strings.length; i += 1) {
            t.strings.push({ name: "string_" + i, type: "STRING", value: strings[i] });
          }
          return t;
        }
        function makeGlobalSubrIndex() {
          return new table_default.Record("Global Subr INDEX", [
            { name: "subrs", type: "INDEX", value: [] }
          ]);
        }
        function makeCharsets(glyphNames, strings) {
          const t = new table_default.Record("Charsets", [
            { name: "format", type: "Card8", value: 0 }
          ]);
          for (let i = 0; i < glyphNames.length; i += 1) {
            const glyphName = glyphNames[i];
            const glyphSID = encodeString(glyphName, strings);
            t.fields.push({ name: "glyph_" + i, type: "SID", value: glyphSID });
          }
          return t;
        }
        function glyphToOps(glyph, version) {
          const ops = [];
          const path = glyph.path;
          if (version < 2) {
            ops.push({ name: "width", type: "NUMBER", value: glyph.advanceWidth });
          }
          let x = 0;
          let y = 0;
          for (let i = 0; i < path.commands.length; i += 1) {
            let dx;
            let dy;
            let cmd = path.commands[i];
            if (cmd.type === "Q") {
              const _13 = 1 / 3;
              const _23 = 2 / 3;
              cmd = {
                type: "C",
                x: cmd.x,
                y: cmd.y,
                x1: Math.round(_13 * x + _23 * cmd.x1),
                y1: Math.round(_13 * y + _23 * cmd.y1),
                x2: Math.round(_13 * cmd.x + _23 * cmd.x1),
                y2: Math.round(_13 * cmd.y + _23 * cmd.y1)
              };
            }
            if (cmd.type === "M") {
              dx = Math.round(cmd.x - x);
              dy = Math.round(cmd.y - y);
              ops.push({ name: "dx", type: "NUMBER", value: dx });
              ops.push({ name: "dy", type: "NUMBER", value: dy });
              ops.push({ name: "rmoveto", type: "OP", value: 21 });
              x = Math.round(cmd.x);
              y = Math.round(cmd.y);
            } else if (cmd.type === "L") {
              dx = Math.round(cmd.x - x);
              dy = Math.round(cmd.y - y);
              ops.push({ name: "dx", type: "NUMBER", value: dx });
              ops.push({ name: "dy", type: "NUMBER", value: dy });
              ops.push({ name: "rlineto", type: "OP", value: 5 });
              x = Math.round(cmd.x);
              y = Math.round(cmd.y);
            } else if (cmd.type === "C") {
              const dx1 = Math.round(cmd.x1 - x);
              const dy1 = Math.round(cmd.y1 - y);
              const dx2 = Math.round(cmd.x2 - cmd.x1);
              const dy2 = Math.round(cmd.y2 - cmd.y1);
              dx = Math.round(cmd.x - cmd.x2);
              dy = Math.round(cmd.y - cmd.y2);
              ops.push({ name: "dx1", type: "NUMBER", value: dx1 });
              ops.push({ name: "dy1", type: "NUMBER", value: dy1 });
              ops.push({ name: "dx2", type: "NUMBER", value: dx2 });
              ops.push({ name: "dy2", type: "NUMBER", value: dy2 });
              ops.push({ name: "dx", type: "NUMBER", value: dx });
              ops.push({ name: "dy", type: "NUMBER", value: dy });
              ops.push({ name: "rrcurveto", type: "OP", value: 8 });
              x = Math.round(cmd.x);
              y = Math.round(cmd.y);
            }
          }
          if (version < 2) {
            ops.push({ name: "endchar", type: "OP", value: 14 });
          }
          return ops;
        }
        function makeCharStringsIndex(glyphs, version) {
          const t = new table_default.Record("CharStrings INDEX", [
            { name: "charStrings", type: "INDEX", value: [] }
          ]);
          for (let i = 0; i < glyphs.length; i += 1) {
            const glyph = glyphs.get(i);
            const ops = glyphToOps(glyph, version);
            t.charStrings.push({ name: glyph.name, type: "CHARSTRING", value: ops });
          }
          return t;
        }
        function makePrivateDict(attrs, strings, version) {
          const t = new table_default.Record("Private DICT", [
            { name: "dict", type: "DICT", value: {} }
          ]);
          t.dict = makeDict(version > 1 ? PRIVATE_DICT_META_CFF2 : PRIVATE_DICT_META, attrs, strings);
          return t;
        }
        function makeCFFTable(glyphs, options) {
          const cffVersion = 1;
          const t = new table_default.Table("CFF ", [
            { name: "header", type: "RECORD" },
            { name: "nameIndex", type: "RECORD" },
            { name: "topDictIndex", type: "RECORD" },
            { name: "stringIndex", type: "RECORD" },
            { name: "globalSubrIndex", type: "RECORD" },
            { name: "charsets", type: "RECORD" },
            { name: "charStringsIndex", type: "RECORD" },
            { name: "privateDict", type: "RECORD" }
          ]);
          const fontScale = 1 / options.unitsPerEm;
          const attrs = {
            version: options.version,
            fullName: options.fullName,
            familyName: options.familyName,
            weight: options.weightName,
            fontBBox: options.fontBBox || [0, 0, 0, 0],
            fontMatrix: [fontScale, 0, 0, fontScale, 0, 0],
            charset: 999,
            encoding: 0,
            charStrings: 999,
            private: [0, 999]
          };
          const topDictOptions = options && options.topDict || {};
          if (cffVersion < 2 && topDictOptions.paintType) {
            attrs.paintType = topDictOptions.paintType;
            attrs.strokeWidth = topDictOptions.strokeWidth || 0;
          }
          const privateAttrs = {};
          const glyphNames = [];
          let glyph;
          for (let i = 1; i < glyphs.length; i += 1) {
            glyph = glyphs.get(i);
            glyphNames.push(glyph.name);
          }
          const strings = [];
          t.header = makeHeader();
          t.nameIndex = makeNameIndex([options.postScriptName]);
          let topDict = makeTopDict(attrs, strings);
          t.topDictIndex = makeTopDictIndex(topDict);
          t.globalSubrIndex = makeGlobalSubrIndex();
          t.charsets = makeCharsets(glyphNames, strings);
          t.charStringsIndex = makeCharStringsIndex(glyphs, cffVersion);
          t.privateDict = makePrivateDict(privateAttrs, strings);
          t.stringIndex = makeStringIndex(strings);
          const startOffset = t.header.sizeOf() + t.nameIndex.sizeOf() + t.topDictIndex.sizeOf() + t.stringIndex.sizeOf() + t.globalSubrIndex.sizeOf();
          attrs.charset = startOffset;
          attrs.encoding = 0;
          attrs.charStrings = attrs.charset + t.charsets.sizeOf();
          attrs.private[1] = attrs.charStrings + t.charStringsIndex.sizeOf();
          topDict = makeTopDict(attrs, strings);
          t.topDictIndex = makeTopDictIndex(topDict);
          return t;
        }
        var cff_default = { parse: parseCFFTable, make: makeCFFTable };
        function parseHeadTable(data2, start) {
          const head = {};
          const p = new parse_default.Parser(data2, start);
          head.version = p.parseVersion();
          head.fontRevision = Math.round(p.parseFixed() * 1e3) / 1e3;
          head.checkSumAdjustment = p.parseULong();
          head.magicNumber = p.parseULong();
          check_default.argument(head.magicNumber === 1594834165, "Font header has wrong magic number.");
          head.flags = p.parseUShort();
          head.unitsPerEm = p.parseUShort();
          head.created = p.parseLongDateTime();
          head.modified = p.parseLongDateTime();
          head.xMin = p.parseShort();
          head.yMin = p.parseShort();
          head.xMax = p.parseShort();
          head.yMax = p.parseShort();
          head.macStyle = p.parseUShort();
          head.lowestRecPPEM = p.parseUShort();
          head.fontDirectionHint = p.parseShort();
          head.indexToLocFormat = p.parseShort();
          head.glyphDataFormat = p.parseShort();
          return head;
        }
        function makeHeadTable(options) {
          const timestamp = Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) + 2082844800;
          let createdTimestamp = timestamp;
          let macStyle = options.macStyle || 0;
          if (options.createdTimestamp) {
            createdTimestamp = options.createdTimestamp + 2082844800;
          }
          return new table_default.Table("head", [
            { name: "version", type: "FIXED", value: 65536 },
            { name: "fontRevision", type: "FIXED", value: 65536 },
            { name: "checkSumAdjustment", type: "ULONG", value: 0 },
            { name: "magicNumber", type: "ULONG", value: 1594834165 },
            { name: "flags", type: "USHORT", value: 0 },
            { name: "unitsPerEm", type: "USHORT", value: 1e3 },
            { name: "created", type: "LONGDATETIME", value: createdTimestamp },
            { name: "modified", type: "LONGDATETIME", value: timestamp },
            { name: "xMin", type: "SHORT", value: 0 },
            { name: "yMin", type: "SHORT", value: 0 },
            { name: "xMax", type: "SHORT", value: 0 },
            { name: "yMax", type: "SHORT", value: 0 },
            { name: "macStyle", type: "USHORT", value: macStyle },
            { name: "lowestRecPPEM", type: "USHORT", value: 0 },
            { name: "fontDirectionHint", type: "SHORT", value: 2 },
            { name: "indexToLocFormat", type: "SHORT", value: 0 },
            { name: "glyphDataFormat", type: "SHORT", value: 0 }
          ], options);
        }
        var head_default = { parse: parseHeadTable, make: makeHeadTable };
        function parseHheaTable(data2, start) {
          const hhea = {};
          const p = new parse_default.Parser(data2, start);
          hhea.version = p.parseVersion();
          hhea.ascender = p.parseShort();
          hhea.descender = p.parseShort();
          hhea.lineGap = p.parseShort();
          hhea.advanceWidthMax = p.parseUShort();
          hhea.minLeftSideBearing = p.parseShort();
          hhea.minRightSideBearing = p.parseShort();
          hhea.xMaxExtent = p.parseShort();
          hhea.caretSlopeRise = p.parseShort();
          hhea.caretSlopeRun = p.parseShort();
          hhea.caretOffset = p.parseShort();
          p.relativeOffset += 8;
          hhea.metricDataFormat = p.parseShort();
          hhea.numberOfHMetrics = p.parseUShort();
          return hhea;
        }
        function makeHheaTable(options) {
          return new table_default.Table("hhea", [
            { name: "version", type: "FIXED", value: 65536 },
            { name: "ascender", type: "FWORD", value: 0 },
            { name: "descender", type: "FWORD", value: 0 },
            { name: "lineGap", type: "FWORD", value: 0 },
            { name: "advanceWidthMax", type: "UFWORD", value: 0 },
            { name: "minLeftSideBearing", type: "FWORD", value: 0 },
            { name: "minRightSideBearing", type: "FWORD", value: 0 },
            { name: "xMaxExtent", type: "FWORD", value: 0 },
            { name: "caretSlopeRise", type: "SHORT", value: 1 },
            { name: "caretSlopeRun", type: "SHORT", value: 0 },
            { name: "caretOffset", type: "SHORT", value: 0 },
            { name: "reserved1", type: "SHORT", value: 0 },
            { name: "reserved2", type: "SHORT", value: 0 },
            { name: "reserved3", type: "SHORT", value: 0 },
            { name: "reserved4", type: "SHORT", value: 0 },
            { name: "metricDataFormat", type: "SHORT", value: 0 },
            { name: "numberOfHMetrics", type: "USHORT", value: 0 }
          ], options);
        }
        var hhea_default = { parse: parseHheaTable, make: makeHheaTable };
        function parseHmtxTableAll(data2, start, numMetrics, numGlyphs, glyphs) {
          let advanceWidth;
          let leftSideBearing;
          const p = new parse_default.Parser(data2, start);
          for (let i = 0; i < numGlyphs; i += 1) {
            if (i < numMetrics) {
              advanceWidth = p.parseUShort();
              leftSideBearing = p.parseShort();
            }
            const glyph = glyphs.get(i);
            glyph.advanceWidth = advanceWidth;
            glyph.leftSideBearing = leftSideBearing;
          }
        }
        function parseHmtxTableOnLowMemory(font, data2, start, numMetrics, numGlyphs) {
          font._hmtxTableData = {};
          let advanceWidth;
          let leftSideBearing;
          const p = new parse_default.Parser(data2, start);
          for (let i = 0; i < numGlyphs; i += 1) {
            if (i < numMetrics) {
              advanceWidth = p.parseUShort();
              leftSideBearing = p.parseShort();
            }
            font._hmtxTableData[i] = {
              advanceWidth,
              leftSideBearing
            };
          }
        }
        function parseHmtxTable(font, data2, start, numMetrics, numGlyphs, glyphs, opt) {
          if (opt.lowMemory)
            parseHmtxTableOnLowMemory(font, data2, start, numMetrics, numGlyphs);
          else
            parseHmtxTableAll(data2, start, numMetrics, numGlyphs, glyphs);
        }
        function makeHmtxTable(glyphs) {
          const t = new table_default.Table("hmtx", []);
          for (let i = 0; i < glyphs.length; i += 1) {
            const glyph = glyphs.get(i);
            const advanceWidth = glyph.advanceWidth || 0;
            const leftSideBearing = glyph.leftSideBearing || 0;
            t.fields.push({ name: "advanceWidth_" + i, type: "USHORT", value: advanceWidth });
            t.fields.push({ name: "leftSideBearing_" + i, type: "SHORT", value: leftSideBearing });
          }
          return t;
        }
        var hmtx_default = { parse: parseHmtxTable, make: makeHmtxTable };
        function makeLtagTable(tags) {
          const result = new table_default.Table("ltag", [
            { name: "version", type: "ULONG", value: 1 },
            { name: "flags", type: "ULONG", value: 0 },
            { name: "numTags", type: "ULONG", value: tags.length }
          ]);
          let stringPool = "";
          const stringPoolOffset = 12 + tags.length * 4;
          for (let i = 0; i < tags.length; ++i) {
            let pos = stringPool.indexOf(tags[i]);
            if (pos < 0) {
              pos = stringPool.length;
              stringPool += tags[i];
            }
            result.fields.push({ name: "offset " + i, type: "USHORT", value: stringPoolOffset + pos });
            result.fields.push({ name: "length " + i, type: "USHORT", value: tags[i].length });
          }
          result.fields.push({ name: "stringPool", type: "CHARARRAY", value: stringPool });
          return result;
        }
        function parseLtagTable(data2, start) {
          const p = new parse_default.Parser(data2, start);
          const tableVersion = p.parseULong();
          check_default.argument(tableVersion === 1, "Unsupported ltag table version.");
          p.skip("uLong", 1);
          const numTags = p.parseULong();
          const tags = [];
          for (let i = 0; i < numTags; i++) {
            let tag = "";
            const offset = start + p.parseUShort();
            const length = p.parseUShort();
            for (let j = offset; j < offset + length; ++j) {
              tag += String.fromCharCode(data2.getInt8(j));
            }
            tags.push(tag);
          }
          return tags;
        }
        var ltag_default = { make: makeLtagTable, parse: parseLtagTable };
        function parseMaxpTable(data2, start) {
          const maxp = {};
          const p = new parse_default.Parser(data2, start);
          maxp.version = p.parseVersion();
          maxp.numGlyphs = p.parseUShort();
          if (maxp.version === 1) {
            maxp.maxPoints = p.parseUShort();
            maxp.maxContours = p.parseUShort();
            maxp.maxCompositePoints = p.parseUShort();
            maxp.maxCompositeContours = p.parseUShort();
            maxp.maxZones = p.parseUShort();
            maxp.maxTwilightPoints = p.parseUShort();
            maxp.maxStorage = p.parseUShort();
            maxp.maxFunctionDefs = p.parseUShort();
            maxp.maxInstructionDefs = p.parseUShort();
            maxp.maxStackElements = p.parseUShort();
            maxp.maxSizeOfInstructions = p.parseUShort();
            maxp.maxComponentElements = p.parseUShort();
            maxp.maxComponentDepth = p.parseUShort();
          }
          return maxp;
        }
        function makeMaxpTable(numGlyphs) {
          return new table_default.Table("maxp", [
            { name: "version", type: "FIXED", value: 20480 },
            { name: "numGlyphs", type: "USHORT", value: numGlyphs }
          ]);
        }
        var maxp_default = { parse: parseMaxpTable, make: makeMaxpTable };
        var unicodeRanges = [
          { begin: 0, end: 127 },
          // Basic Latin
          { begin: 128, end: 255 },
          // Latin-1 Supplement
          { begin: 256, end: 383 },
          // Latin Extended-A
          { begin: 384, end: 591 },
          // Latin Extended-B
          { begin: 592, end: 687 },
          // IPA Extensions
          { begin: 688, end: 767 },
          // Spacing Modifier Letters
          { begin: 768, end: 879 },
          // Combining Diacritical Marks
          { begin: 880, end: 1023 },
          // Greek and Coptic
          { begin: 11392, end: 11519 },
          // Coptic
          { begin: 1024, end: 1279 },
          // Cyrillic
          { begin: 1328, end: 1423 },
          // Armenian
          { begin: 1424, end: 1535 },
          // Hebrew
          { begin: 42240, end: 42559 },
          // Vai
          { begin: 1536, end: 1791 },
          // Arabic
          { begin: 1984, end: 2047 },
          // NKo
          { begin: 2304, end: 2431 },
          // Devanagari
          { begin: 2432, end: 2559 },
          // Bengali
          { begin: 2560, end: 2687 },
          // Gurmukhi
          { begin: 2688, end: 2815 },
          // Gujarati
          { begin: 2816, end: 2943 },
          // Oriya
          { begin: 2944, end: 3071 },
          // Tamil
          { begin: 3072, end: 3199 },
          // Telugu
          { begin: 3200, end: 3327 },
          // Kannada
          { begin: 3328, end: 3455 },
          // Malayalam
          { begin: 3584, end: 3711 },
          // Thai
          { begin: 3712, end: 3839 },
          // Lao
          { begin: 4256, end: 4351 },
          // Georgian
          { begin: 6912, end: 7039 },
          // Balinese
          { begin: 4352, end: 4607 },
          // Hangul Jamo
          { begin: 7680, end: 7935 },
          // Latin Extended Additional
          { begin: 7936, end: 8191 },
          // Greek Extended
          { begin: 8192, end: 8303 },
          // General Punctuation
          { begin: 8304, end: 8351 },
          // Superscripts And Subscripts
          { begin: 8352, end: 8399 },
          // Currency Symbol
          { begin: 8400, end: 8447 },
          // Combining Diacritical Marks For Symbols
          { begin: 8448, end: 8527 },
          // Letterlike Symbols
          { begin: 8528, end: 8591 },
          // Number Forms
          { begin: 8592, end: 8703 },
          // Arrows
          { begin: 8704, end: 8959 },
          // Mathematical Operators
          { begin: 8960, end: 9215 },
          // Miscellaneous Technical
          { begin: 9216, end: 9279 },
          // Control Pictures
          { begin: 9280, end: 9311 },
          // Optical Character Recognition
          { begin: 9312, end: 9471 },
          // Enclosed Alphanumerics
          { begin: 9472, end: 9599 },
          // Box Drawing
          { begin: 9600, end: 9631 },
          // Block Elements
          { begin: 9632, end: 9727 },
          // Geometric Shapes
          { begin: 9728, end: 9983 },
          // Miscellaneous Symbols
          { begin: 9984, end: 10175 },
          // Dingbats
          { begin: 12288, end: 12351 },
          // CJK Symbols And Punctuation
          { begin: 12352, end: 12447 },
          // Hiragana
          { begin: 12448, end: 12543 },
          // Katakana
          { begin: 12544, end: 12591 },
          // Bopomofo
          { begin: 12592, end: 12687 },
          // Hangul Compatibility Jamo
          { begin: 43072, end: 43135 },
          // Phags-pa
          { begin: 12800, end: 13055 },
          // Enclosed CJK Letters And Months
          { begin: 13056, end: 13311 },
          // CJK Compatibility
          { begin: 44032, end: 55215 },
          // Hangul Syllables
          { begin: 55296, end: 57343 },
          // Non-Plane 0 *
          { begin: 67840, end: 67871 },
          // Phoenicia
          { begin: 19968, end: 40959 },
          // CJK Unified Ideographs
          { begin: 57344, end: 63743 },
          // Private Use Area (plane 0)
          { begin: 12736, end: 12783 },
          // CJK Strokes
          { begin: 64256, end: 64335 },
          // Alphabetic Presentation Forms
          { begin: 64336, end: 65023 },
          // Arabic Presentation Forms-A
          { begin: 65056, end: 65071 },
          // Combining Half Marks
          { begin: 65040, end: 65055 },
          // Vertical Forms
          { begin: 65104, end: 65135 },
          // Small Form Variants
          { begin: 65136, end: 65279 },
          // Arabic Presentation Forms-B
          { begin: 65280, end: 65519 },
          // Halfwidth And Fullwidth Forms
          { begin: 65520, end: 65535 },
          // Specials
          { begin: 3840, end: 4095 },
          // Tibetan
          { begin: 1792, end: 1871 },
          // Syriac
          { begin: 1920, end: 1983 },
          // Thaana
          { begin: 3456, end: 3583 },
          // Sinhala
          { begin: 4096, end: 4255 },
          // Myanmar
          { begin: 4608, end: 4991 },
          // Ethiopic
          { begin: 5024, end: 5119 },
          // Cherokee
          { begin: 5120, end: 5759 },
          // Unified Canadian Aboriginal Syllabics
          { begin: 5760, end: 5791 },
          // Ogham
          { begin: 5792, end: 5887 },
          // Runic
          { begin: 6016, end: 6143 },
          // Khmer
          { begin: 6144, end: 6319 },
          // Mongolian
          { begin: 10240, end: 10495 },
          // Braille Patterns
          { begin: 40960, end: 42127 },
          // Yi Syllables
          { begin: 5888, end: 5919 },
          // Tagalog
          { begin: 66304, end: 66351 },
          // Old Italic
          { begin: 66352, end: 66383 },
          // Gothic
          { begin: 66560, end: 66639 },
          // Deseret
          { begin: 118784, end: 119039 },
          // Byzantine Musical Symbols
          { begin: 119808, end: 120831 },
          // Mathematical Alphanumeric Symbols
          { begin: 1044480, end: 1048573 },
          // Private Use (plane 15)
          { begin: 65024, end: 65039 },
          // Variation Selectors
          { begin: 917504, end: 917631 },
          // Tags
          { begin: 6400, end: 6479 },
          // Limbu
          { begin: 6480, end: 6527 },
          // Tai Le
          { begin: 6528, end: 6623 },
          // New Tai Lue
          { begin: 6656, end: 6687 },
          // Buginese
          { begin: 11264, end: 11359 },
          // Glagolitic
          { begin: 11568, end: 11647 },
          // Tifinagh
          { begin: 19904, end: 19967 },
          // Yijing Hexagram Symbols
          { begin: 43008, end: 43055 },
          // Syloti Nagri
          { begin: 65536, end: 65663 },
          // Linear B Syllabary
          { begin: 65856, end: 65935 },
          // Ancient Greek Numbers
          { begin: 66432, end: 66463 },
          // Ugaritic
          { begin: 66464, end: 66527 },
          // Old Persian
          { begin: 66640, end: 66687 },
          // Shavian
          { begin: 66688, end: 66735 },
          // Osmanya
          { begin: 67584, end: 67647 },
          // Cypriot Syllabary
          { begin: 68096, end: 68191 },
          // Kharoshthi
          { begin: 119552, end: 119647 },
          // Tai Xuan Jing Symbols
          { begin: 73728, end: 74751 },
          // Cuneiform
          { begin: 119648, end: 119679 },
          // Counting Rod Numerals
          { begin: 7040, end: 7103 },
          // Sundanese
          { begin: 7168, end: 7247 },
          // Lepcha
          { begin: 7248, end: 7295 },
          // Ol Chiki
          { begin: 43136, end: 43231 },
          // Saurashtra
          { begin: 43264, end: 43311 },
          // Kayah Li
          { begin: 43312, end: 43359 },
          // Rejang
          { begin: 43520, end: 43615 },
          // Cham
          { begin: 65936, end: 65999 },
          // Ancient Symbols
          { begin: 66e3, end: 66047 },
          // Phaistos Disc
          { begin: 66208, end: 66271 },
          // Carian
          { begin: 127024, end: 127135 }
          // Domino Tiles
        ];
        function getUnicodeRange(unicode) {
          for (let i = 0; i < unicodeRanges.length; i += 1) {
            const range = unicodeRanges[i];
            if (unicode >= range.begin && unicode < range.end) {
              return i;
            }
          }
          return -1;
        }
        function parseOS2Table(data2, start) {
          const os2 = {};
          const p = new parse_default.Parser(data2, start);
          os2.version = p.parseUShort();
          os2.xAvgCharWidth = p.parseShort();
          os2.usWeightClass = p.parseUShort();
          os2.usWidthClass = p.parseUShort();
          os2.fsType = p.parseUShort();
          os2.ySubscriptXSize = p.parseShort();
          os2.ySubscriptYSize = p.parseShort();
          os2.ySubscriptXOffset = p.parseShort();
          os2.ySubscriptYOffset = p.parseShort();
          os2.ySuperscriptXSize = p.parseShort();
          os2.ySuperscriptYSize = p.parseShort();
          os2.ySuperscriptXOffset = p.parseShort();
          os2.ySuperscriptYOffset = p.parseShort();
          os2.yStrikeoutSize = p.parseShort();
          os2.yStrikeoutPosition = p.parseShort();
          os2.sFamilyClass = p.parseShort();
          os2.panose = [];
          for (let i = 0; i < 10; i++) {
            os2.panose[i] = p.parseByte();
          }
          os2.ulUnicodeRange1 = p.parseULong();
          os2.ulUnicodeRange2 = p.parseULong();
          os2.ulUnicodeRange3 = p.parseULong();
          os2.ulUnicodeRange4 = p.parseULong();
          os2.achVendID = String.fromCharCode(p.parseByte(), p.parseByte(), p.parseByte(), p.parseByte());
          os2.fsSelection = p.parseUShort();
          os2.usFirstCharIndex = p.parseUShort();
          os2.usLastCharIndex = p.parseUShort();
          os2.sTypoAscender = p.parseShort();
          os2.sTypoDescender = p.parseShort();
          os2.sTypoLineGap = p.parseShort();
          os2.usWinAscent = p.parseUShort();
          os2.usWinDescent = p.parseUShort();
          if (os2.version >= 1) {
            os2.ulCodePageRange1 = p.parseULong();
            os2.ulCodePageRange2 = p.parseULong();
          }
          if (os2.version >= 2) {
            os2.sxHeight = p.parseShort();
            os2.sCapHeight = p.parseShort();
            os2.usDefaultChar = p.parseUShort();
            os2.usBreakChar = p.parseUShort();
            os2.usMaxContent = p.parseUShort();
          }
          return os2;
        }
        function makeOS2Table(options) {
          return new table_default.Table("OS/2", [
            { name: "version", type: "USHORT", value: 3 },
            { name: "xAvgCharWidth", type: "SHORT", value: 0 },
            { name: "usWeightClass", type: "USHORT", value: 0 },
            { name: "usWidthClass", type: "USHORT", value: 0 },
            { name: "fsType", type: "USHORT", value: 0 },
            { name: "ySubscriptXSize", type: "SHORT", value: 650 },
            { name: "ySubscriptYSize", type: "SHORT", value: 699 },
            { name: "ySubscriptXOffset", type: "SHORT", value: 0 },
            { name: "ySubscriptYOffset", type: "SHORT", value: 140 },
            { name: "ySuperscriptXSize", type: "SHORT", value: 650 },
            { name: "ySuperscriptYSize", type: "SHORT", value: 699 },
            { name: "ySuperscriptXOffset", type: "SHORT", value: 0 },
            { name: "ySuperscriptYOffset", type: "SHORT", value: 479 },
            { name: "yStrikeoutSize", type: "SHORT", value: 49 },
            { name: "yStrikeoutPosition", type: "SHORT", value: 258 },
            { name: "sFamilyClass", type: "SHORT", value: 0 },
            { name: "bFamilyType", type: "BYTE", value: 0 },
            { name: "bSerifStyle", type: "BYTE", value: 0 },
            { name: "bWeight", type: "BYTE", value: 0 },
            { name: "bProportion", type: "BYTE", value: 0 },
            { name: "bContrast", type: "BYTE", value: 0 },
            { name: "bStrokeVariation", type: "BYTE", value: 0 },
            { name: "bArmStyle", type: "BYTE", value: 0 },
            { name: "bLetterform", type: "BYTE", value: 0 },
            { name: "bMidline", type: "BYTE", value: 0 },
            { name: "bXHeight", type: "BYTE", value: 0 },
            { name: "ulUnicodeRange1", type: "ULONG", value: 0 },
            { name: "ulUnicodeRange2", type: "ULONG", value: 0 },
            { name: "ulUnicodeRange3", type: "ULONG", value: 0 },
            { name: "ulUnicodeRange4", type: "ULONG", value: 0 },
            { name: "achVendID", type: "CHARARRAY", value: "XXXX" },
            { name: "fsSelection", type: "USHORT", value: 0 },
            { name: "usFirstCharIndex", type: "USHORT", value: 0 },
            { name: "usLastCharIndex", type: "USHORT", value: 0 },
            { name: "sTypoAscender", type: "SHORT", value: 0 },
            { name: "sTypoDescender", type: "SHORT", value: 0 },
            { name: "sTypoLineGap", type: "SHORT", value: 0 },
            { name: "usWinAscent", type: "USHORT", value: 0 },
            { name: "usWinDescent", type: "USHORT", value: 0 },
            { name: "ulCodePageRange1", type: "ULONG", value: 0 },
            { name: "ulCodePageRange2", type: "ULONG", value: 0 },
            { name: "sxHeight", type: "SHORT", value: 0 },
            { name: "sCapHeight", type: "SHORT", value: 0 },
            { name: "usDefaultChar", type: "USHORT", value: 0 },
            { name: "usBreakChar", type: "USHORT", value: 0 },
            { name: "usMaxContext", type: "USHORT", value: 0 }
          ], options);
        }
        var os2_default = { parse: parseOS2Table, make: makeOS2Table, unicodeRanges, getUnicodeRange };
        function parsePostTable(data2, start) {
          const post = {};
          const p = new parse_default.Parser(data2, start);
          post.version = p.parseVersion();
          post.italicAngle = p.parseFixed();
          post.underlinePosition = p.parseShort();
          post.underlineThickness = p.parseShort();
          post.isFixedPitch = p.parseULong();
          post.minMemType42 = p.parseULong();
          post.maxMemType42 = p.parseULong();
          post.minMemType1 = p.parseULong();
          post.maxMemType1 = p.parseULong();
          switch (post.version) {
            case 1:
              post.names = standardNames.slice();
              break;
            case 2:
              post.numberOfGlyphs = p.parseUShort();
              post.glyphNameIndex = new Array(post.numberOfGlyphs);
              for (let i = 0; i < post.numberOfGlyphs; i++) {
                post.glyphNameIndex[i] = p.parseUShort();
              }
              post.names = [];
              for (let i = 0; i < post.numberOfGlyphs; i++) {
                if (post.glyphNameIndex[i] >= standardNames.length) {
                  const nameLength = p.parseChar();
                  post.names.push(p.parseString(nameLength));
                }
              }
              break;
            case 2.5:
              post.numberOfGlyphs = p.parseUShort();
              post.offset = new Array(post.numberOfGlyphs);
              for (let i = 0; i < post.numberOfGlyphs; i++) {
                post.offset[i] = p.parseChar();
              }
              break;
          }
          return post;
        }
        function makePostTable(font) {
          const {
            italicAngle = Math.round((font.italicAngle || 0) * 65536),
            underlinePosition = 0,
            underlineThickness = 0,
            isFixedPitch = 0,
            minMemType42 = 0,
            maxMemType42 = 0,
            minMemType1 = 0,
            maxMemType1 = 0
          } = font.tables.post || {};
          return new table_default.Table("post", [
            { name: "version", type: "FIXED", value: 196608 },
            { name: "italicAngle", type: "FIXED", value: italicAngle },
            { name: "underlinePosition", type: "FWORD", value: underlinePosition },
            { name: "underlineThickness", type: "FWORD", value: underlineThickness },
            { name: "isFixedPitch", type: "ULONG", value: isFixedPitch },
            { name: "minMemType42", type: "ULONG", value: minMemType42 },
            { name: "maxMemType42", type: "ULONG", value: maxMemType42 },
            { name: "minMemType1", type: "ULONG", value: minMemType1 },
            { name: "maxMemType1", type: "ULONG", value: maxMemType1 }
          ]);
        }
        var post_default = { parse: parsePostTable, make: makePostTable };
        var subtableParsers = new Array(9);
        subtableParsers[1] = function parseLookup1() {
          const start = this.offset + this.relativeOffset;
          const substFormat = this.parseUShort();
          if (substFormat === 1) {
            return {
              substFormat: 1,
              coverage: this.parsePointer(Parser.coverage),
              deltaGlyphId: this.parseShort()
            };
          } else if (substFormat === 2) {
            return {
              substFormat: 2,
              coverage: this.parsePointer(Parser.coverage),
              substitute: this.parseOffset16List()
            };
          }
          check_default.assert(false, "0x" + start.toString(16) + ": lookup type 1 format must be 1 or 2.");
        };
        subtableParsers[2] = function parseLookup2() {
          const substFormat = this.parseUShort();
          check_default.argument(substFormat === 1, "GSUB Multiple Substitution Subtable identifier-format must be 1");
          return {
            substFormat,
            coverage: this.parsePointer(Parser.coverage),
            sequences: this.parseListOfLists()
          };
        };
        subtableParsers[3] = function parseLookup3() {
          const substFormat = this.parseUShort();
          check_default.argument(substFormat === 1, "GSUB Alternate Substitution Subtable identifier-format must be 1");
          return {
            substFormat,
            coverage: this.parsePointer(Parser.coverage),
            alternateSets: this.parseListOfLists()
          };
        };
        subtableParsers[4] = function parseLookup4() {
          const substFormat = this.parseUShort();
          check_default.argument(substFormat === 1, "GSUB ligature table identifier-format must be 1");
          return {
            substFormat,
            coverage: this.parsePointer(Parser.coverage),
            ligatureSets: this.parseListOfLists(function() {
              return {
                ligGlyph: this.parseUShort(),
                components: this.parseUShortList(this.parseUShort() - 1)
              };
            })
          };
        };
        var lookupRecordDesc = {
          sequenceIndex: Parser.uShort,
          lookupListIndex: Parser.uShort
        };
        subtableParsers[5] = function parseLookup5() {
          const start = this.offset + this.relativeOffset;
          const substFormat = this.parseUShort();
          if (substFormat === 1) {
            return {
              substFormat,
              coverage: this.parsePointer(Parser.coverage),
              ruleSets: this.parseListOfLists(function() {
                const glyphCount = this.parseUShort();
                const substCount = this.parseUShort();
                return {
                  input: this.parseUShortList(glyphCount - 1),
                  lookupRecords: this.parseRecordList(substCount, lookupRecordDesc)
                };
              })
            };
          } else if (substFormat === 2) {
            return {
              substFormat,
              coverage: this.parsePointer(Parser.coverage),
              classDef: this.parsePointer(Parser.classDef),
              classSets: this.parseListOfLists(function() {
                const glyphCount = this.parseUShort();
                const substCount = this.parseUShort();
                return {
                  classes: this.parseUShortList(glyphCount - 1),
                  lookupRecords: this.parseRecordList(substCount, lookupRecordDesc)
                };
              })
            };
          } else if (substFormat === 3) {
            const glyphCount = this.parseUShort();
            const substCount = this.parseUShort();
            return {
              substFormat,
              coverages: this.parseList(glyphCount, Parser.pointer(Parser.coverage)),
              lookupRecords: this.parseRecordList(substCount, lookupRecordDesc)
            };
          }
          check_default.assert(false, "0x" + start.toString(16) + ": lookup type 5 format must be 1, 2 or 3.");
        };
        subtableParsers[6] = function parseLookup6() {
          const start = this.offset + this.relativeOffset;
          const substFormat = this.parseUShort();
          if (substFormat === 1) {
            return {
              substFormat: 1,
              coverage: this.parsePointer(Parser.coverage),
              chainRuleSets: this.parseListOfLists(function() {
                return {
                  backtrack: this.parseUShortList(),
                  input: this.parseUShortList(this.parseShort() - 1),
                  lookahead: this.parseUShortList(),
                  lookupRecords: this.parseRecordList(lookupRecordDesc)
                };
              })
            };
          } else if (substFormat === 2) {
            return {
              substFormat: 2,
              coverage: this.parsePointer(Parser.coverage),
              backtrackClassDef: this.parsePointer(Parser.classDef),
              inputClassDef: this.parsePointer(Parser.classDef),
              lookaheadClassDef: this.parsePointer(Parser.classDef),
              chainClassSet: this.parseListOfLists(function() {
                return {
                  backtrack: this.parseUShortList(),
                  input: this.parseUShortList(this.parseShort() - 1),
                  lookahead: this.parseUShortList(),
                  lookupRecords: this.parseRecordList(lookupRecordDesc)
                };
              })
            };
          } else if (substFormat === 3) {
            return {
              substFormat: 3,
              backtrackCoverage: this.parseList(Parser.pointer(Parser.coverage)),
              inputCoverage: this.parseList(Parser.pointer(Parser.coverage)),
              lookaheadCoverage: this.parseList(Parser.pointer(Parser.coverage)),
              lookupRecords: this.parseRecordList(lookupRecordDesc)
            };
          }
          check_default.assert(false, "0x" + start.toString(16) + ": lookup type 6 format must be 1, 2 or 3.");
        };
        subtableParsers[7] = function parseLookup7() {
          const substFormat = this.parseUShort();
          check_default.argument(substFormat === 1, "GSUB Extension Substitution subtable identifier-format must be 1");
          const extensionLookupType = this.parseUShort();
          const extensionParser = new Parser(this.data, this.offset + this.parseULong());
          return {
            substFormat: 1,
            lookupType: extensionLookupType,
            extension: subtableParsers[extensionLookupType].call(extensionParser)
          };
        };
        subtableParsers[8] = function parseLookup8() {
          const substFormat = this.parseUShort();
          check_default.argument(substFormat === 1, "GSUB Reverse Chaining Contextual Single Substitution Subtable identifier-format must be 1");
          return {
            substFormat,
            coverage: this.parsePointer(Parser.coverage),
            backtrackCoverage: this.parseList(Parser.pointer(Parser.coverage)),
            lookaheadCoverage: this.parseList(Parser.pointer(Parser.coverage)),
            substitutes: this.parseUShortList()
          };
        };
        function parseGsubTable(data2, start) {
          start = start || 0;
          const p = new Parser(data2, start);
          const tableVersion = p.parseVersion(1);
          check_default.argument(tableVersion === 1 || tableVersion === 1.1, "Unsupported GSUB table version.");
          if (tableVersion === 1) {
            return {
              version: tableVersion,
              scripts: p.parseScriptList(),
              features: p.parseFeatureList(),
              lookups: p.parseLookupList(subtableParsers)
            };
          } else {
            return {
              version: tableVersion,
              scripts: p.parseScriptList(),
              features: p.parseFeatureList(),
              lookups: p.parseLookupList(subtableParsers),
              variations: p.parseFeatureVariationsList()
            };
          }
        }
        var subtableMakers = new Array(9);
        subtableMakers[1] = function makeLookup1(subtable) {
          if (subtable.substFormat === 1) {
            return new table_default.Table("substitutionTable", [
              { name: "substFormat", type: "USHORT", value: 1 },
              { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) },
              { name: "deltaGlyphID", type: "SHORT", value: subtable.deltaGlyphId }
            ]);
          } else if (subtable.substFormat === 2) {
            return new table_default.Table("substitutionTable", [
              { name: "substFormat", type: "USHORT", value: 2 },
              { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) }
            ].concat(table_default.ushortList("substitute", subtable.substitute)));
          }
          check_default.fail("Lookup type 1 substFormat must be 1 or 2.");
        };
        subtableMakers[2] = function makeLookup2(subtable) {
          check_default.assert(subtable.substFormat === 1, "Lookup type 2 substFormat must be 1.");
          return new table_default.Table("substitutionTable", [
            { name: "substFormat", type: "USHORT", value: 1 },
            { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) }
          ].concat(table_default.tableList("seqSet", subtable.sequences, function(sequenceSet) {
            return new table_default.Table("sequenceSetTable", table_default.ushortList("sequence", sequenceSet));
          })));
        };
        subtableMakers[3] = function makeLookup3(subtable) {
          check_default.assert(subtable.substFormat === 1, "Lookup type 3 substFormat must be 1.");
          return new table_default.Table("substitutionTable", [
            { name: "substFormat", type: "USHORT", value: 1 },
            { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) }
          ].concat(table_default.tableList("altSet", subtable.alternateSets, function(alternateSet) {
            return new table_default.Table("alternateSetTable", table_default.ushortList("alternate", alternateSet));
          })));
        };
        subtableMakers[4] = function makeLookup4(subtable) {
          check_default.assert(subtable.substFormat === 1, "Lookup type 4 substFormat must be 1.");
          return new table_default.Table("substitutionTable", [
            { name: "substFormat", type: "USHORT", value: 1 },
            { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) }
          ].concat(table_default.tableList("ligSet", subtable.ligatureSets, function(ligatureSet) {
            return new table_default.Table("ligatureSetTable", table_default.tableList("ligature", ligatureSet, function(ligature) {
              return new table_default.Table(
                "ligatureTable",
                [{ name: "ligGlyph", type: "USHORT", value: ligature.ligGlyph }].concat(table_default.ushortList("component", ligature.components, ligature.components.length + 1))
              );
            }));
          })));
        };
        subtableMakers[5] = function makeLookup5(subtable) {
          if (subtable.substFormat === 1) {
            return new table_default.Table("contextualSubstitutionTable", [
              { name: "substFormat", type: "USHORT", value: subtable.substFormat },
              { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) }
            ].concat(table_default.tableList("sequenceRuleSet", subtable.ruleSets, function(sequenceRuleSet) {
              if (!sequenceRuleSet) {
                return new table_default.Table("NULL", null);
              }
              return new table_default.Table("sequenceRuleSetTable", table_default.tableList("sequenceRule", sequenceRuleSet, function(sequenceRule) {
                let tableData = table_default.ushortList("seqLookup", [], sequenceRule.lookupRecords.length).concat(table_default.ushortList("inputSequence", sequenceRule.input, sequenceRule.input.length + 1));
                [tableData[0], tableData[1]] = [tableData[1], tableData[0]];
                for (let i = 0; i < sequenceRule.lookupRecords.length; i++) {
                  const record = sequenceRule.lookupRecords[i];
                  tableData = tableData.concat({ name: "sequenceIndex" + i, type: "USHORT", value: record.sequenceIndex }).concat({ name: "lookupListIndex" + i, type: "USHORT", value: record.lookupListIndex });
                }
                return new table_default.Table("sequenceRuleTable", tableData);
              }));
            })));
          } else if (subtable.substFormat === 2) {
            return new table_default.Table("contextualSubstitutionTable", [
              { name: "substFormat", type: "USHORT", value: subtable.substFormat },
              { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) },
              { name: "classDef", type: "TABLE", value: new table_default.ClassDef(subtable.classDef) }
            ].concat(table_default.tableList("classSeqRuleSet", subtable.classSets, function(classSeqRuleSet) {
              if (!classSeqRuleSet) {
                return new table_default.Table("NULL", null);
              }
              return new table_default.Table("classSeqRuleSetTable", table_default.tableList("classSeqRule", classSeqRuleSet, function(classSeqRule) {
                let tableData = table_default.ushortList("classes", classSeqRule.classes, classSeqRule.classes.length + 1).concat(table_default.ushortList("seqLookupCount", [], classSeqRule.lookupRecords.length));
                for (let i = 0; i < classSeqRule.lookupRecords.length; i++) {
                  const record = classSeqRule.lookupRecords[i];
                  tableData = tableData.concat({ name: "sequenceIndex" + i, type: "USHORT", value: record.sequenceIndex }).concat({ name: "lookupListIndex" + i, type: "USHORT", value: record.lookupListIndex });
                }
                return new table_default.Table("classSeqRuleTable", tableData);
              }));
            })));
          } else if (subtable.substFormat === 3) {
            let tableData = [
              { name: "substFormat", type: "USHORT", value: subtable.substFormat }
            ];
            tableData.push({ name: "inputGlyphCount", type: "USHORT", value: subtable.coverages.length });
            tableData.push({ name: "substitutionCount", type: "USHORT", value: subtable.lookupRecords.length });
            for (let i = 0; i < subtable.coverages.length; i++) {
              const coverage = subtable.coverages[i];
              tableData.push({ name: "inputCoverage" + i, type: "TABLE", value: new table_default.Coverage(coverage) });
            }
            for (let i = 0; i < subtable.lookupRecords.length; i++) {
              const record = subtable.lookupRecords[i];
              tableData = tableData.concat({ name: "sequenceIndex" + i, type: "USHORT", value: record.sequenceIndex }).concat({ name: "lookupListIndex" + i, type: "USHORT", value: record.lookupListIndex });
            }
            let returnTable = new table_default.Table("contextualSubstitutionTable", tableData);
            return returnTable;
          }
          check_default.assert(false, "lookup type 5 format must be 1, 2 or 3.");
        };
        subtableMakers[6] = function makeLookup6(subtable) {
          if (subtable.substFormat === 1) {
            let returnTable = new table_default.Table("chainContextTable", [
              { name: "substFormat", type: "USHORT", value: subtable.substFormat },
              { name: "coverage", type: "TABLE", value: new table_default.Coverage(subtable.coverage) }
            ].concat(table_default.tableList("chainRuleSet", subtable.chainRuleSets, function(chainRuleSet) {
              return new table_default.Table("chainRuleSetTable", table_default.tableList("chainRule", chainRuleSet, function(chainRule) {
                let tableData = table_default.ushortList("backtrackGlyph", chainRule.backtrack, chainRule.backtrack.length).concat(table_default.ushortList("inputGlyph", chainRule.input, chainRule.input.length + 1)).concat(table_default.ushortList("lookaheadGlyph", chainRule.lookahead, chainRule.lookahead.length)).concat(table_default.ushortList("substitution", [], chainRule.lookupRecords.length));
                for (let i = 0; i < chainRule.lookupRecords.length; i++) {
                  const record = chainRule.lookupRecords[i];
                  tableData = tableData.concat({ name: "sequenceIndex" + i, type: "USHORT", value: record.sequenceIndex }).concat({ name: "lookupListIndex" + i, type: "USHORT", value: record.lookupListIndex });
                }
                return new table_default.Table("chainRuleTable", tableData);
              }));
            })));
            return returnTable;
          } else if (subtable.substFormat === 2) {
            check_default.assert(false, "lookup type 6 format 2 is not yet supported.");
          } else if (subtable.substFormat === 3) {
            let tableData = [
              { name: "substFormat", type: "USHORT", value: subtable.substFormat }
            ];
            tableData.push({ name: "backtrackGlyphCount", type: "USHORT", value: subtable.backtrackCoverage.length });
            for (let i = 0; i < subtable.backtrackCoverage.length; i++) {
              const coverage = subtable.backtrackCoverage[i];
              tableData.push({ name: "backtrackCoverage" + i, type: "TABLE", value: new table_default.Coverage(coverage) });
            }
            tableData.push({ name: "inputGlyphCount", type: "USHORT", value: subtable.inputCoverage.length });
            for (let i = 0; i < subtable.inputCoverage.length; i++) {
              const coverage = subtable.inputCoverage[i];
              tableData.push({ name: "inputCoverage" + i, type: "TABLE", value: new table_default.Coverage(coverage) });
            }
            tableData.push({ name: "lookaheadGlyphCount", type: "USHORT", value: subtable.lookaheadCoverage.length });
            for (let i = 0; i < subtable.lookaheadCoverage.length; i++) {
              const coverage = subtable.lookaheadCoverage[i];
              tableData.push({ name: "lookaheadCoverage" + i, type: "TABLE", value: new table_default.Coverage(coverage) });
            }
            tableData.push({ name: "substitutionCount", type: "USHORT", value: subtable.lookupRecords.length });
            for (let i = 0; i < subtable.lookupRecords.length; i++) {
              const record = subtable.lookupRecords[i];
              tableData = tableData.concat({ name: "sequenceIndex" + i, type: "USHORT", value: record.sequenceIndex }).concat({ name: "lookupListIndex" + i, type: "USHORT", value: record.lookupListIndex });
            }
            let returnTable = new table_default.Table("chainContextTable", tableData);
            return returnTable;
          }
          check_default.assert(false, "lookup type 6 format must be 1, 2 or 3.");
        };
        function makeGsubTable(gsub) {
          return new table_default.Table("GSUB", [
            { name: "version", type: "ULONG", value: 65536 },
            { name: "scripts", type: "TABLE", value: new table_default.ScriptList(gsub.scripts) },
            { name: "features", type: "TABLE", value: new table_default.FeatureList(gsub.features) },
            { name: "lookups", type: "TABLE", value: new table_default.LookupList(gsub.lookups, subtableMakers) }
          ]);
        }
        var gsub_default = { parse: parseGsubTable, make: makeGsubTable };
        function parseMetaTable(data2, start) {
          const p = new parse_default.Parser(data2, start);
          const tableVersion = p.parseULong();
          check_default.argument(tableVersion === 1, "Unsupported META table version.");
          p.parseULong();
          p.parseULong();
          const numDataMaps = p.parseULong();
          const tags = {};
          for (let i = 0; i < numDataMaps; i++) {
            const tag = p.parseTag();
            const dataOffset = p.parseULong();
            const dataLength = p.parseULong();
            if (tag === "appl" || tag === "bild")
              continue;
            const text = decode.UTF8(data2, start + dataOffset, dataLength);
            tags[tag] = text;
          }
          return tags;
        }
        function makeMetaTable(tags) {
          const numTags = Object.keys(tags).length;
          let stringPool = "";
          const stringPoolOffset = 16 + numTags * 12;
          const result = new table_default.Table("meta", [
            { name: "version", type: "ULONG", value: 1 },
            { name: "flags", type: "ULONG", value: 0 },
            { name: "offset", type: "ULONG", value: stringPoolOffset },
            { name: "numTags", type: "ULONG", value: numTags }
          ]);
          for (let tag in tags) {
            const pos = stringPool.length;
            stringPool += tags[tag];
            result.fields.push({ name: "tag " + tag, type: "TAG", value: tag });
            result.fields.push({ name: "offset " + tag, type: "ULONG", value: stringPoolOffset + pos });
            result.fields.push({ name: "length " + tag, type: "ULONG", value: tags[tag].length });
          }
          result.fields.push({ name: "stringPool", type: "CHARARRAY", value: stringPool });
          return result;
        }
        var meta_default = { parse: parseMetaTable, make: makeMetaTable };
        function parseColrTable(data2, start) {
          const p = new Parser(data2, start);
          const version = p.parseUShort();
          if (version !== 0) {
            console.warn("Only COLRv0 is currently fully supported. A subset of color glyphs might be available in this font if provided in the v0 format.");
          }
          const numBaseGlyphRecords = p.parseUShort();
          const baseGlyphRecordsOffset = p.parseOffset32();
          const layerRecordsOffset = p.parseOffset32();
          const numLayerRecords = p.parseUShort();
          p.relativeOffset = baseGlyphRecordsOffset;
          const baseGlyphRecords = p.parseRecordList(numBaseGlyphRecords, {
            glyphID: Parser.uShort,
            firstLayerIndex: Parser.uShort,
            numLayers: Parser.uShort
          });
          p.relativeOffset = layerRecordsOffset;
          const layerRecords = p.parseRecordList(numLayerRecords, {
            glyphID: Parser.uShort,
            paletteIndex: Parser.uShort
          });
          return {
            version,
            baseGlyphRecords,
            layerRecords
          };
        }
        function makeColrTable({ version = 0, baseGlyphRecords = [], layerRecords = [] }) {
          check_default.argument(version === 0, "Only COLRv0 supported.");
          const baseGlyphRecordsOffset = 14;
          const layerRecordsOffset = baseGlyphRecordsOffset + baseGlyphRecords.length * 6;
          return new table_default.Table("COLR", [
            { name: "version", type: "USHORT", value: version },
            { name: "numBaseGlyphRecords", type: "USHORT", value: baseGlyphRecords.length },
            { name: "baseGlyphRecordsOffset", type: "ULONG", value: baseGlyphRecordsOffset },
            { name: "layerRecordsOffset", type: "ULONG", value: layerRecordsOffset },
            { name: "numLayerRecords", type: "USHORT", value: layerRecords.length },
            ...baseGlyphRecords.map((glyph, i) => [
              { name: "glyphID_" + i, type: "USHORT", value: glyph.glyphID },
              { name: "firstLayerIndex_" + i, type: "USHORT", value: glyph.firstLayerIndex },
              { name: "numLayers_" + i, type: "USHORT", value: glyph.numLayers }
            ]).flat(),
            ...layerRecords.map((layer, i) => [
              { name: "LayerGlyphID_" + i, type: "USHORT", value: layer.glyphID },
              { name: "paletteIndex_" + i, type: "USHORT", value: layer.paletteIndex }
            ]).flat()
          ]);
        }
        var colr_default = { parse: parseColrTable, make: makeColrTable };
        function makeFvarAxis(n, axis) {
          return [
            { name: "tag_" + n, type: "TAG", value: axis.tag },
            { name: "minValue_" + n, type: "FIXED", value: axis.minValue << 16 },
            { name: "defaultValue_" + n, type: "FIXED", value: axis.defaultValue << 16 },
            { name: "maxValue_" + n, type: "FIXED", value: axis.maxValue << 16 },
            { name: "flags_" + n, type: "USHORT", value: 0 },
            { name: "nameID_" + n, type: "USHORT", value: axis.axisNameID }
          ];
        }
        function parseFvarAxis(data2, start, names) {
          const axis = {};
          const p = new parse_default.Parser(data2, start);
          axis.tag = p.parseTag();
          axis.minValue = p.parseFixed();
          axis.defaultValue = p.parseFixed();
          axis.maxValue = p.parseFixed();
          p.skip("uShort", 1);
          const axisNameID = p.parseUShort();
          axis.axisNameID = axisNameID;
          axis.name = getNameByID(names, axisNameID);
          return axis;
        }
        function makeFvarInstance(n, inst, axes, optionalFields = {}) {
          const fields = [
            { name: "nameID_" + n, type: "USHORT", value: inst.subfamilyNameID },
            { name: "flags_" + n, type: "USHORT", value: 0 }
          ];
          for (let i = 0; i < axes.length; ++i) {
            const axisTag = axes[i].tag;
            fields.push({
              name: "axis_" + n + " " + axisTag,
              type: "FIXED",
              value: inst.coordinates[axisTag] << 16
            });
          }
          if (optionalFields && optionalFields.postScriptNameID) {
            fields.push({
              name: "postScriptNameID_",
              type: "USHORT",
              value: inst.postScriptNameID !== void 0 ? inst.postScriptNameID : 65535
            });
          }
          return fields;
        }
        function parseFvarInstance(data2, start, axes, names, instanceSize) {
          const inst = {};
          const p = new parse_default.Parser(data2, start);
          const subfamilyNameID = p.parseUShort();
          inst.subfamilyNameID = subfamilyNameID;
          inst.name = getNameByID(names, subfamilyNameID, [2, 17]);
          p.skip("uShort", 1);
          inst.coordinates = {};
          for (let i = 0; i < axes.length; ++i) {
            inst.coordinates[axes[i].tag] = p.parseFixed();
          }
          if (p.relativeOffset === instanceSize) {
            inst.postScriptNameID = void 0;
            inst.postScriptName = void 0;
            return inst;
          }
          const postScriptNameID = p.parseUShort();
          inst.postScriptNameID = postScriptNameID == 65535 ? void 0 : postScriptNameID;
          inst.postScriptName = inst.postScriptNameID !== void 0 ? getNameByID(names, postScriptNameID, [6]) : "";
          return inst;
        }
        function makeFvarTable(fvar, names) {
          const result = new table_default.Table("fvar", [
            { name: "version", type: "ULONG", value: 65536 },
            { name: "offsetToData", type: "USHORT", value: 0 },
            { name: "countSizePairs", type: "USHORT", value: 2 },
            { name: "axisCount", type: "USHORT", value: fvar.axes.length },
            { name: "axisSize", type: "USHORT", value: 20 },
            { name: "instanceCount", type: "USHORT", value: fvar.instances.length },
            { name: "instanceSize", type: "USHORT", value: 4 + fvar.axes.length * 4 }
          ]);
          result.offsetToData = result.sizeOf();
          for (let i = 0; i < fvar.axes.length; i++) {
            result.fields = result.fields.concat(makeFvarAxis(i, fvar.axes[i], names));
          }
          const optionalFields = {};
          for (let j = 0; j < fvar.instances.length; j++) {
            if (fvar.instances[j].postScriptNameID !== void 0) {
              result.instanceSize += 2;
              optionalFields.postScriptNameID = true;
              break;
            }
          }
          for (let j = 0; j < fvar.instances.length; j++) {
            result.fields = result.fields.concat(makeFvarInstance(
              j,
              fvar.instances[j],
              fvar.axes,
              optionalFields
            ));
          }
          return result;
        }
        function parseFvarTable(data2, start, names) {
          const p = new parse_default.Parser(data2, start);
          const tableVersion = p.parseULong();
          check_default.argument(tableVersion === 65536, "Unsupported fvar table version.");
          const offsetToData = p.parseOffset16();
          p.skip("uShort", 1);
          const axisCount = p.parseUShort();
          const axisSize = p.parseUShort();
          const instanceCount = p.parseUShort();
          const instanceSize = p.parseUShort();
          const axes = [];
          for (let i = 0; i < axisCount; i++) {
            axes.push(parseFvarAxis(data2, start + offsetToData + i * axisSize, names));
          }
          const instances = [];
          const instanceStart = start + offsetToData + axisCount * axisSize;
          for (let j = 0; j < instanceCount; j++) {
            instances.push(parseFvarInstance(data2, instanceStart + j * instanceSize, axes, names, instanceSize));
          }
          return { axes, instances };
        }
        var fvar_default = { make: makeFvarTable, parse: parseFvarTable };
        var axisRecordStruct = {
          tag: Parser.tag,
          nameID: Parser.uShort,
          ordering: Parser.uShort
        };
        var axisValueParsers = new Array(5);
        axisValueParsers[1] = function axisValueParser1() {
          return {
            axisIndex: this.parseUShort(),
            flags: this.parseUShort(),
            valueNameID: this.parseUShort(),
            value: this.parseFixed()
          };
        };
        axisValueParsers[2] = function axisValueParser2() {
          return {
            axisIndex: this.parseUShort(),
            flags: this.parseUShort(),
            valueNameID: this.parseUShort(),
            nominalValue: this.parseFixed(),
            rangeMinValue: this.parseFixed(),
            rangeMaxValue: this.parseFixed()
          };
        };
        axisValueParsers[3] = function axisValueParser3() {
          return {
            axisIndex: this.parseUShort(),
            flags: this.parseUShort(),
            valueNameID: this.parseUShort(),
            value: this.parseFixed(),
            linkedValue: this.parseFixed()
          };
        };
        axisValueParsers[4] = function axisValueParser4() {
          const axisCount = this.parseUShort();
          return {
            flags: this.parseUShort(),
            valueNameID: this.parseUShort(),
            axisValues: this.parseList(axisCount, function() {
              return {
                axisIndex: this.parseUShort(),
                value: this.parseFixed()
              };
            })
          };
        };
        function parseSTATAxisValue() {
          const valueTableFormat = this.parseUShort();
          const axisValueParser = axisValueParsers[valueTableFormat];
          const formatStub = {
            format: valueTableFormat
          };
          if (axisValueParser === void 0) {
            console.warn(`Unknown axis value table format ${valueTableFormat}`);
            return formatStub;
          }
          return Object.assign(formatStub, this.parseStruct(axisValueParser.bind(this)));
        }
        function parseSTATTable(data2, start, fvar) {
          if (!start) {
            start = 0;
          }
          const p = new parse_default.Parser(data2, start);
          const tableVersionMajor = p.parseUShort();
          const tableVersionMinor = p.parseUShort();
          if (tableVersionMajor !== 1) {
            console.warn(`Unsupported STAT table version ${tableVersionMajor}.${tableVersionMinor}`);
          }
          const version = [
            tableVersionMajor,
            tableVersionMinor
          ];
          const designAxisSize = p.parseUShort();
          const designAxisCount = p.parseUShort();
          const designAxesOffset = p.parseOffset32();
          const axisValueCount = p.parseUShort();
          const offsetToAxisValueOffsets = p.parseOffset32();
          const elidedFallbackNameID = tableVersionMajor > 1 || tableVersionMinor > 0 ? p.parseUShort() : void 0;
          if (fvar !== void 0) {
            check_default.argument(designAxisCount >= fvar.axes.length, "STAT axis count must be greater than or equal to fvar axis count");
          }
          if (axisValueCount > 0) {
            check_default.argument(designAxisCount >= 0, "STAT axis count must be greater than 0 if STAT axis value count is greater than 0");
          }
          const axes = [];
          for (let i = 0; i < designAxisCount; i++) {
            p.offset = start + designAxesOffset;
            p.relativeOffset = i * designAxisSize;
            axes.push(p.parseStruct(axisRecordStruct));
          }
          p.offset = start;
          p.relativeOffset = offsetToAxisValueOffsets;
          const valueOffsets = p.parseUShortList(axisValueCount);
          const values = [];
          for (let i = 0; i < axisValueCount; i++) {
            p.offset = start + offsetToAxisValueOffsets;
            p.relativeOffset = valueOffsets[i];
            values.push(parseSTATAxisValue.apply(p));
          }
          return {
            version,
            axes,
            values,
            elidedFallbackNameID
          };
        }
        var axisValueMakers = new Array(5);
        axisValueMakers[1] = function axisValueMaker1(n, table) {
          return [
            { name: `format${n}`, type: "USHORT", value: 1 },
            { name: `axisIndex${n}`, type: "USHORT", value: table.axisIndex },
            { name: `flags${n}`, type: "USHORT", value: table.flags },
            { name: `valueNameID${n}`, type: "USHORT", value: table.valueNameID },
            { name: `value${n}`, type: "FLOAT", value: table.value }
          ];
        };
        axisValueMakers[2] = function axisValueMaker2(n, table) {
          return [
            { name: `format${n}`, type: "USHORT", value: 2 },
            { name: `axisIndex${n}`, type: "USHORT", value: table.axisIndex },
            { name: `flags${n}`, type: "USHORT", value: table.flags },
            { name: `valueNameID${n}`, type: "USHORT", value: table.valueNameID },
            { name: `nominalValue${n}`, type: "FLOAT", value: table.nominalValue },
            { name: `rangeMinValue${n}`, type: "FLOAT", value: table.rangeMinValue },
            { name: `rangeMaxValue${n}`, type: "FLOAT", value: table.rangeMaxValue }
          ];
        };
        axisValueMakers[3] = function axisValueMaker3(n, table) {
          return [
            { name: `format${n}`, type: "USHORT", value: 3 },
            { name: `axisIndex${n}`, type: "USHORT", value: table.axisIndex },
            { name: `flags${n}`, type: "USHORT", value: table.flags },
            { name: `valueNameID${n}`, type: "USHORT", value: table.valueNameID },
            { name: `value${n}`, type: "FLOAT", value: table.value },
            { name: `linkedValue${n}`, type: "FLOAT", value: table.linkedValue }
          ];
        };
        axisValueMakers[4] = function axisValueMaker4(n, table) {
          let returnFields = [
            { name: `format${n}`, type: "USHORT", value: 4 },
            { name: `axisCount${n}`, type: "USHORT", value: table.axisValues.length },
            { name: `flags${n}`, type: "USHORT", value: table.flags },
            { name: `valueNameID${n}`, type: "USHORT", value: table.valueNameID }
          ];
          for (let i = 0; i < table.axisValues.length; i++) {
            returnFields = returnFields.concat([
              { name: `format${n}axisIndex${i}`, type: "USHORT", value: table.axisValues[i].axisIndex },
              { name: `format${n}value${i}`, type: "FLOAT", value: table.axisValues[i].value }
            ]);
          }
          return returnFields;
        };
        function makeSTATAxisRecord(n, axis) {
          return new table_default.Record("axisRecord_" + n, [
            { name: "axisTag_" + n, type: "TAG", value: axis.tag },
            { name: "axisNameID_" + n, type: "USHORT", value: axis.nameID },
            { name: "axisOrdering_" + n, type: "USHORT", value: axis.ordering }
          ]);
        }
        function makeSTATValueTable(n, tableData) {
          const valueTableFormat = tableData.format;
          const axisValueMaker = axisValueMakers[valueTableFormat];
          check_default.argument(axisValueMaker !== void 0, `Unknown axis value table format ${valueTableFormat}`);
          const fields = axisValueMaker(n, tableData);
          return new table_default.Table("axisValueTable_" + n, fields);
        }
        function makeSTATTable(STAT) {
          const result = new table_default.Table("STAT", [
            { name: "majorVersion", type: "USHORT", value: 1 },
            { name: "minorVersion", type: "USHORT", value: 2 },
            { name: "designAxisSize", type: "USHORT", value: 8 },
            { name: "designAxisCount", type: "USHORT", value: STAT.axes.length },
            { name: "designAxesOffset", type: "ULONG", value: 0 },
            { name: "axisValueCount", type: "USHORT", value: STAT.values.length },
            { name: "offsetToAxisValueOffsets", type: "ULONG", value: 0 },
            { name: "elidedFallbackNameID", type: "USHORT", value: STAT.elidedFallbackNameID }
          ]);
          result.designAxesOffset = result.offsetToAxisValueOffsets = result.sizeOf();
          for (let i = 0; i < STAT.axes.length; i++) {
            const axisRecord = makeSTATAxisRecord(i, STAT.axes[i]);
            result.offsetToAxisValueOffsets += axisRecord.sizeOf();
            result.fields = result.fields.concat(axisRecord.fields);
          }
          const axisValueOffsets = [];
          let axisValueTables = [];
          let axisValueTableOffset = STAT.values.length * 2;
          for (let j = 0; j < STAT.values.length; j++) {
            const axisValueTable = makeSTATValueTable(j, STAT.values[j]);
            axisValueOffsets.push({
              name: "offset_" + j,
              type: "USHORT",
              value: axisValueTableOffset
            });
            axisValueTableOffset += axisValueTable.sizeOf();
            axisValueTables = axisValueTables.concat(axisValueTable.fields);
          }
          result.fields = result.fields.concat(axisValueOffsets);
          result.fields = result.fields.concat(axisValueTables);
          return result;
        }
        var stat_default = { make: makeSTATTable, parse: parseSTATTable };
        function makeAvarAxisValueMap(n, axisValueMap) {
          return new table_default.Record("axisValueMap_" + n, [
            { name: "fromCoordinate_" + n, type: "F2DOT14", value: axisValueMap.fromCoordinate },
            { name: "toCoordinate_" + n, type: "F2DOT14", value: axisValueMap.toCoordinate }
          ]);
        }
        function makeAvarSegmentMap(n, axis) {
          const returnTable = new table_default.Record("segmentMap_" + n, [
            { name: "positionMapCount_" + n, type: "USHORT", value: axis.axisValueMaps.length }
          ]);
          let axisValueMaps = [];
          for (let i = 0; i < axis.axisValueMaps.length; i++) {
            const valueMap = makeAvarAxisValueMap(`${n}_${i}`, axis.axisValueMaps[i]);
            axisValueMaps = axisValueMaps.concat(valueMap.fields);
          }
          returnTable.fields = returnTable.fields.concat(axisValueMaps);
          return returnTable;
        }
        function makeAvarTable(avar, fvar) {
          check_default.argument(avar.axisSegmentMaps.length === fvar.axes.length, "avar axis count must correspond to fvar axis count");
          const result = new table_default.Table("avar", [
            { name: "majorVersion", type: "USHORT", value: 1 },
            { name: "minorVersion", type: "USHORT", value: 0 },
            { name: "reserved", type: "USHORT", value: 0 },
            { name: "axisCount", type: "USHORT", value: avar.axisSegmentMaps.length }
          ]);
          for (let i = 0; i < avar.axisSegmentMaps.length; i++) {
            const axisRecord = makeAvarSegmentMap(i, avar.axisSegmentMaps[i]);
            result.fields = result.fields.concat(axisRecord.fields);
          }
          return result;
        }
        function parseAvarTable(data2, start, fvar) {
          if (!start) {
            start = 0;
          }
          const p = new Parser(data2, start);
          const tableVersionMajor = p.parseUShort();
          const tableVersionMinor = p.parseUShort();
          if (tableVersionMajor !== 1) {
            console.warn(`Unsupported avar table version ${tableVersionMajor}.${tableVersionMinor}`);
          }
          p.skip("uShort", 1);
          const axisCount = p.parseUShort();
          check_default.argument(axisCount === fvar.axes.length, "avar axis count must correspond to fvar axis count");
          const axisSegmentMaps = [];
          for (let i = 0; i < axisCount; i++) {
            const axisValueMaps = [];
            const positionMapCount = p.parseUShort();
            for (let j = 0; j < positionMapCount; j++) {
              const fromCoordinate = p.parseF2Dot14();
              const toCoordinate = p.parseF2Dot14();
              axisValueMaps.push({
                fromCoordinate,
                toCoordinate
              });
            }
            axisSegmentMaps.push({
              axisValueMaps
            });
          }
          return {
            version: [tableVersionMajor, tableVersionMinor],
            axisSegmentMaps
          };
        }
        var avar_default = { make: makeAvarTable, parse: parseAvarTable };
        function parseCvarTable(data2, start, fvar, cvt) {
          const p = new parse_default.Parser(data2, start);
          const cvtVariations = p.parseTupleVariationStore(
            p.relativeOffset,
            fvar.axes.length,
            "cvar",
            cvt
          );
          const tableVersionMajor = p.parseUShort();
          const tableVersionMinor = p.parseUShort();
          if (tableVersionMajor !== 1) {
            console.warn(`Unsupported cvar table version ${tableVersionMajor}.${tableVersionMinor}`);
          }
          return {
            version: [tableVersionMajor, tableVersionMinor],
            ...cvtVariations
          };
        }
        function makeCvarTable() {
          console.warn("Writing of cvar tables is not yet supported.");
        }
        var cvar_default = { make: makeCvarTable, parse: parseCvarTable };
        function parseGvarTable(data2, start, fvar, glyphs) {
          const p = new parse_default.Parser(data2, start);
          const tableVersionMajor = p.parseUShort();
          const tableVersionMinor = p.parseUShort();
          if (tableVersionMajor !== 1) {
            console.warn(`Unsupported gvar table version ${tableVersionMajor}.${tableVersionMinor}`);
          }
          const axisCount = p.parseUShort();
          if (axisCount !== fvar.axes.length) {
            console.warn(`axisCount ${axisCount} in gvar table does not match the number of axes ${fvar.axes.length} in the fvar table!`);
          }
          const sharedTupleCount = p.parseUShort();
          const sharedTuples = p.parsePointer32(function() {
            return this.parseTupleRecords(sharedTupleCount, axisCount);
          });
          const glyphVariations = p.parseTupleVariationStoreList(axisCount, "gvar", glyphs);
          return {
            version: [tableVersionMajor, tableVersionMinor],
            sharedTuples,
            glyphVariations
          };
        }
        function makeGvarTable() {
          console.warn("Writing of gvar tables is not yet supported.");
        }
        var gvar_default = { make: makeGvarTable, parse: parseGvarTable };
        function parseGaspTable(data2, start) {
          const gasp = {};
          const p = new parse_default.Parser(data2, start);
          gasp.version = p.parseUShort();
          check_default.argument(gasp.version <= 1, "Unsupported gasp table version.");
          gasp.numRanges = p.parseUShort();
          gasp.gaspRanges = [];
          for (let i = 0; i < gasp.numRanges; i++) {
            gasp.gaspRanges[i] = {
              rangeMaxPPEM: p.parseUShort(),
              rangeGaspBehavior: p.parseUShort()
            };
          }
          return gasp;
        }
        function makeGaspTable(gasp) {
          const result = new table_default.Table("gasp", [
            { name: "version", type: "USHORT", value: 1 },
            { name: "numRanges", type: "USHORT", value: gasp.numRanges }
          ]);
          for (let i in gasp.gaspRanges) {
            result.fields.push({ name: "rangeMaxPPEM", type: "USHORT", value: gasp.gaspRanges[i].rangeMaxPPEM });
            result.fields.push({ name: "rangeGaspBehavior", type: "USHORT", value: gasp.gaspRanges[i].rangeGaspBehavior });
          }
          return result;
        }
        var gasp_default = { parse: parseGaspTable, make: makeGaspTable };
        function parseSvgTable(data2, offset) {
          const svgTable = /* @__PURE__ */ new Map();
          const buf = data2.buffer;
          const p = new Parser(data2, offset);
          const version = p.parseUShort();
          if (version !== 0) return svgTable;
          p.relativeOffset = p.parseOffset32();
          const svgDocumentListOffset = data2.byteOffset + offset + p.relativeOffset;
          const numEntries = p.parseUShort();
          const svgDocMap = /* @__PURE__ */ new Map();
          for (let i = 0; i < numEntries; i++) {
            const startGlyphID = p.parseUShort();
            const endGlyphID = p.parseUShort();
            const svgDocOffset = svgDocumentListOffset + p.parseOffset32();
            const svgDocLength = p.parseULong();
            let svgDoc = svgDocMap.get(svgDocOffset);
            if (svgDoc === void 0) {
              svgDoc = new Uint8Array(buf, svgDocOffset, svgDocLength);
              svgDocMap.set(svgDocOffset, svgDoc);
            }
            for (let i2 = startGlyphID; i2 <= endGlyphID; i2++) {
              svgTable.set(i2, svgDoc);
            }
          }
          return svgTable;
        }
        function makeSvgTable(svgTable) {
          const glyphIds = Array.from(svgTable.keys()).sort();
          const documentRecords = [];
          const documentBuffers = [];
          const documentOffsets = /* @__PURE__ */ new Map();
          let nextSvgDocOffset = 0;
          let record = { endGlyphID: null };
          for (let i = 0, l = glyphIds.length; i < l; i++) {
            const glyphId = glyphIds[i];
            const svgDoc = svgTable.get(glyphId);
            let svgDocOffset = documentOffsets.get(svgDoc);
            if (svgDocOffset === void 0) {
              svgDocOffset = nextSvgDocOffset;
              documentBuffers.push(svgDoc);
              documentOffsets.set(svgDoc, svgDocOffset);
              nextSvgDocOffset += svgDoc.byteLength;
            }
            if (glyphId - 1 === record.endGlyphID && svgDocOffset === record.svgDocOffset) {
              record.endGlyphID = glyphId;
            } else {
              record = {
                startGlyphID: glyphId,
                endGlyphID: glyphId,
                svgDocOffset,
                svgDocLength: svgDoc.byteLength
              };
              documentRecords.push(record);
            }
          }
          const numEntries = documentRecords.length;
          const numDocuments = documentBuffers.length;
          const documentsOffset = 2 + numEntries * (2 + 2 + 4 + 4);
          const fields = new Array(3 + 1 + numEntries * 4 + numDocuments);
          let fieldIndex = 0;
          fields[fieldIndex++] = { name: "version", type: "USHORT", value: 0 };
          fields[fieldIndex++] = { name: "svgDocumentListOffset", type: "ULONG", value: 2 + 4 + 4 };
          fields[fieldIndex++] = { name: "reserved", type: "ULONG", value: 0 };
          fields[fieldIndex++] = { name: "numEntries", type: "USHORT", value: numEntries };
          for (let i = 0; i < numEntries; i++) {
            const namePrefix = "documentRecord_" + i;
            const { startGlyphID, endGlyphID, svgDocOffset, svgDocLength } = documentRecords[i];
            fields[fieldIndex++] = { name: namePrefix + "_startGlyphID", type: "USHORT", value: startGlyphID };
            fields[fieldIndex++] = { name: namePrefix + "_endGlyphID", type: "USHORT", value: endGlyphID };
            fields[fieldIndex++] = { name: namePrefix + "_svgDocOffset", type: "ULONG", value: documentsOffset + svgDocOffset };
            fields[fieldIndex++] = { name: namePrefix + "_svgDocLength", type: "ULONG", value: svgDocLength };
          }
          for (let i = 0; i < numDocuments; i++) {
            fields[fieldIndex++] = { name: "svgDoc_" + i, type: "LITERAL", value: documentBuffers[i] };
          }
          return new table_default.Table("SVG ", fields);
        }
        var svg_default = {
          make: makeSvgTable,
          parse: parseSvgTable
        };
        function log2(v) {
          return Math.log(v) / Math.log(2) | 0;
        }
        function computeCheckSum(bytes) {
          while (bytes.length % 4 !== 0) {
            bytes.push(0);
          }
          let sum = 0;
          for (let i = 0; i < bytes.length; i += 4) {
            sum += (bytes[i] << 24) + (bytes[i + 1] << 16) + (bytes[i + 2] << 8) + bytes[i + 3];
          }
          sum %= Math.pow(2, 32);
          return sum;
        }
        function makeTableRecord(tag, checkSum, offset, length) {
          return new table_default.Record("Table Record", [
            { name: "tag", type: "TAG", value: tag !== void 0 ? tag : "" },
            { name: "checkSum", type: "ULONG", value: checkSum !== void 0 ? checkSum : 0 },
            { name: "offset", type: "ULONG", value: offset !== void 0 ? offset : 0 },
            { name: "length", type: "ULONG", value: length !== void 0 ? length : 0 }
          ]);
        }
        function makeSfntTable(tables) {
          const sfnt = new table_default.Table("sfnt", [
            { name: "version", type: "TAG", value: "OTTO" },
            { name: "numTables", type: "USHORT", value: 0 },
            { name: "searchRange", type: "USHORT", value: 0 },
            { name: "entrySelector", type: "USHORT", value: 0 },
            { name: "rangeShift", type: "USHORT", value: 0 }
          ]);
          sfnt.tables = tables;
          sfnt.numTables = tables.length;
          const highestPowerOf2 = Math.pow(2, log2(sfnt.numTables));
          sfnt.searchRange = 16 * highestPowerOf2;
          sfnt.entrySelector = log2(highestPowerOf2);
          sfnt.rangeShift = sfnt.numTables * 16 - sfnt.searchRange;
          const recordFields = [];
          const tableFields = [];
          let offset = sfnt.sizeOf() + makeTableRecord().sizeOf() * sfnt.numTables;
          while (offset % 4 !== 0) {
            offset += 1;
            tableFields.push({ name: "padding", type: "BYTE", value: 0 });
          }
          for (let i = 0; i < tables.length; i += 1) {
            const t = tables[i];
            check_default.argument(t.tableName.length === 4, "Table name" + t.tableName + " is invalid.");
            const tableLength = t.sizeOf();
            const tableRecord = makeTableRecord(t.tableName, computeCheckSum(t.encode()), offset, tableLength);
            recordFields.push({ name: tableRecord.tag + " Table Record", type: "RECORD", value: tableRecord });
            tableFields.push({ name: t.tableName + " table", type: "RECORD", value: t });
            offset += tableLength;
            check_default.argument(!isNaN(offset), "Something went wrong calculating the offset.");
            while (offset % 4 !== 0) {
              offset += 1;
              tableFields.push({ name: "padding", type: "BYTE", value: 0 });
            }
          }
          recordFields.sort(function(r1, r2) {
            if (r1.value.tag > r2.value.tag) {
              return 1;
            } else {
              return -1;
            }
          });
          sfnt.fields = sfnt.fields.concat(recordFields);
          sfnt.fields = sfnt.fields.concat(tableFields);
          return sfnt;
        }
        function metricsForChar(font, chars, notFoundMetrics) {
          for (let i = 0; i < chars.length; i += 1) {
            const glyphIndex = font.charToGlyphIndex(chars[i]);
            if (glyphIndex > 0) {
              const glyph = font.glyphs.get(glyphIndex);
              return glyph.getMetrics();
            }
          }
          return notFoundMetrics;
        }
        function average(vs) {
          let sum = 0;
          for (let i = 0; i < vs.length; i += 1) {
            sum += vs[i];
          }
          return sum / vs.length;
        }
        function fontToSfntTable(font) {
          const xMins = [];
          const yMins = [];
          const xMaxs = [];
          const yMaxs = [];
          const advanceWidths = [];
          const leftSideBearings = [];
          const rightSideBearings = [];
          let firstCharIndex;
          let lastCharIndex = 0;
          let ulUnicodeRange1 = 0;
          let ulUnicodeRange2 = 0;
          let ulUnicodeRange3 = 0;
          let ulUnicodeRange4 = 0;
          for (let i = 0; i < font.glyphs.length; i += 1) {
            const glyph = font.glyphs.get(i);
            const unicode = glyph.unicode | 0;
            if (isNaN(glyph.advanceWidth)) {
              throw new Error("Glyph " + glyph.name + " (" + i + "): advanceWidth is not a number.");
            }
            if (firstCharIndex > unicode || firstCharIndex === void 0) {
              if (unicode > 0) {
                firstCharIndex = unicode;
              }
            }
            if (lastCharIndex < unicode) {
              lastCharIndex = unicode;
            }
            const position = os2_default.getUnicodeRange(unicode);
            if (position < 32) {
              ulUnicodeRange1 |= 1 << position;
            } else if (position < 64) {
              ulUnicodeRange2 |= 1 << position - 32;
            } else if (position < 96) {
              ulUnicodeRange3 |= 1 << position - 64;
            } else if (position < 123) {
              ulUnicodeRange4 |= 1 << position - 96;
            } else {
              throw new Error("Unicode ranges bits > 123 are reserved for internal usage");
            }
            if (glyph.name === ".notdef") continue;
            const metrics = glyph.getMetrics();
            xMins.push(metrics.xMin);
            yMins.push(metrics.yMin);
            xMaxs.push(metrics.xMax);
            yMaxs.push(metrics.yMax);
            leftSideBearings.push(metrics.leftSideBearing);
            rightSideBearings.push(metrics.rightSideBearing);
            advanceWidths.push(glyph.advanceWidth);
          }
          const globals = {
            xMin: Math.min.apply(null, xMins),
            yMin: Math.min.apply(null, yMins),
            xMax: Math.max.apply(null, xMaxs),
            yMax: Math.max.apply(null, yMaxs),
            advanceWidthMax: Math.max.apply(null, advanceWidths),
            advanceWidthAvg: average(advanceWidths),
            minLeftSideBearing: Math.min.apply(null, leftSideBearings),
            maxLeftSideBearing: Math.max.apply(null, leftSideBearings),
            minRightSideBearing: Math.min.apply(null, rightSideBearings)
          };
          globals.ascender = font.ascender;
          globals.descender = font.descender;
          let macStyle = 0;
          if (font.weightClass >= 600) {
            macStyle |= font.macStyleValues.BOLD;
          }
          if (font.italicAngle < 0) {
            macStyle |= font.macStyleValues.ITALIC;
          }
          const headTable = head_default.make({
            flags: 3,
            // 00000011 (baseline for font at y=0; left sidebearing point at x=0)
            unitsPerEm: font.unitsPerEm,
            xMin: globals.xMin,
            yMin: globals.yMin,
            xMax: globals.xMax,
            yMax: globals.yMax,
            lowestRecPPEM: 3,
            macStyle,
            createdTimestamp: font.createdTimestamp
          });
          const hheaTable = hhea_default.make({
            ascender: globals.ascender,
            descender: globals.descender,
            advanceWidthMax: globals.advanceWidthMax,
            minLeftSideBearing: globals.minLeftSideBearing,
            minRightSideBearing: globals.minRightSideBearing,
            xMaxExtent: globals.maxLeftSideBearing + (globals.xMax - globals.xMin),
            numberOfHMetrics: font.glyphs.length
          });
          const maxpTable = maxp_default.make(font.glyphs.length);
          const os2Table = os2_default.make(Object.assign({
            xAvgCharWidth: Math.round(globals.advanceWidthAvg),
            usFirstCharIndex: firstCharIndex,
            usLastCharIndex: lastCharIndex,
            ulUnicodeRange1,
            ulUnicodeRange2,
            ulUnicodeRange3,
            ulUnicodeRange4,
            // See http://typophile.com/node/13081 for more info on vertical metrics.
            // We get metrics for typical characters (such as "x" for xHeight).
            // We provide some fallback characters if characters are unavailable: their
            // ordering was chosen experimentally.
            sTypoAscender: globals.ascender,
            sTypoDescender: globals.descender,
            sTypoLineGap: 0,
            usWinAscent: globals.yMax,
            usWinDescent: Math.abs(globals.yMin),
            ulCodePageRange1: 1,
            // FIXME: hard-code Latin 1 support for now
            sxHeight: metricsForChar(font, "xyvw", { yMax: Math.round(globals.ascender / 2) }).yMax,
            sCapHeight: metricsForChar(font, "HIKLEFJMNTZBDPRAGOQSUVWXY", globals).yMax,
            usDefaultChar: font.hasChar(" ") ? 32 : 0,
            // Use space as the default character, if available.
            usBreakChar: font.hasChar(" ") ? 32 : 0
            // Use space as the break character, if available.
          }, font.tables.os2));
          const hmtxTable = hmtx_default.make(font.glyphs);
          const cmapTable = cmap_default.make(font.glyphs);
          const englishFamilyName = font.getEnglishName("fontFamily");
          const englishStyleName = font.getEnglishName("fontSubfamily");
          const englishFullName = englishFamilyName + " " + englishStyleName;
          let postScriptName = font.getEnglishName("postScriptName");
          if (!postScriptName) {
            postScriptName = englishFamilyName.replace(/\s/g, "") + "-" + englishStyleName;
          }
          const names = {};
          for (let n in font.names) {
            names[n] = font.names[n];
          }
          names.unicode = names.unicode || {};
          names.macintosh = names.macintosh || {};
          names.windows = names.windows || {};
          const fontNamesUnicode = font.names.unicode || {};
          const fontNamesMacintosh = font.names.macintosh || {};
          const fontNamesWindows = font.names.windows || {};
          for (const platform in names) {
            names[platform] = names[platform] || {};
            if (!names[platform].uniqueID) {
              const manufacturer = font.getEnglishName("manufacturer") || "";
              names[platform].uniqueID = { en: `${manufacturer}: ${englishFullName}` };
            }
            if (!names[platform].postScriptName) {
              names[platform].postScriptName = { en: postScriptName };
            }
          }
          if (!names.unicode.preferredFamily) {
            names.unicode.preferredFamily = fontNamesUnicode.fontFamily || fontNamesMacintosh.fontFamily || fontNamesWindows.fontFamily;
          }
          if (!names.macintosh.preferredFamily) {
            names.macintosh.preferredFamily = fontNamesMacintosh.fontFamily || fontNamesUnicode.fontFamily || fontNamesWindows.fontFamily;
          }
          if (!names.windows.preferredFamily) {
            names.windows.preferredFamily = fontNamesWindows.fontFamily || fontNamesUnicode.fontFamily || fontNamesMacintosh.fontFamily;
          }
          if (!names.unicode.preferredSubfamily) {
            names.unicode.preferredSubfamily = fontNamesUnicode.fontSubfamily || fontNamesMacintosh.fontSubfamily || fontNamesWindows.fontSubfamily;
          }
          if (!names.macintosh.preferredSubfamily) {
            names.macintosh.preferredSubfamily = fontNamesMacintosh.fontSubfamily || fontNamesUnicode.fontSubfamily || fontNamesWindows.fontSubfamily;
          }
          if (!names.windows.preferredSubfamily) {
            names.windows.preferredSubfamily = fontNamesWindows.fontSubfamily || fontNamesUnicode.fontSubfamily || fontNamesMacintosh.fontSubfamily;
          }
          const languageTags = [];
          const nameTable = name_default.make(names, languageTags);
          const ltagTable = languageTags.length > 0 ? ltag_default.make(languageTags) : void 0;
          const postTable = post_default.make(font);
          const cffTable = cff_default.make(font.glyphs, {
            version: font.getEnglishName("version"),
            fullName: englishFullName,
            familyName: englishFamilyName,
            weightName: englishStyleName,
            postScriptName,
            unitsPerEm: font.unitsPerEm,
            fontBBox: [0, globals.yMin, globals.ascender, globals.advanceWidthMax],
            topDict: font.tables.cff && font.tables.cff.topDict || {}
          });
          const metaTable = font.metas && Object.keys(font.metas).length > 0 ? meta_default.make(font.metas) : void 0;
          const tables = [headTable, hheaTable, maxpTable, os2Table, nameTable, cmapTable, postTable, cffTable, hmtxTable];
          if (ltagTable) {
            tables.push(ltagTable);
          }
          const optionalTables = {
            gsub: gsub_default,
            cpal: cpal_default,
            colr: colr_default,
            stat: stat_default,
            avar: avar_default,
            cvar: cvar_default,
            fvar: fvar_default,
            gvar: gvar_default,
            gasp: gasp_default,
            svg: svg_default
          };
          const optionalTableArgs = {
            avar: [font.tables.fvar],
            fvar: [font.names]
          };
          for (let tableName in optionalTables) {
            const table = font.tables[tableName];
            if (table) {
              const tableData = optionalTables[tableName].make.call(font, table, ...optionalTableArgs[tableName] || []);
              if (tableData) {
                tables.push(tableData);
              }
            }
          }
          if (metaTable) {
            tables.push(metaTable);
          }
          const sfntTable = makeSfntTable(tables);
          const bytes = sfntTable.encode();
          const checkSum = computeCheckSum(bytes);
          const tableFields = sfntTable.fields;
          let checkSumAdjusted = false;
          for (let i = 0; i < tableFields.length; i += 1) {
            if (tableFields[i].name === "head table") {
              tableFields[i].value.checkSumAdjustment = 2981146554 - checkSum;
              checkSumAdjusted = true;
              break;
            }
          }
          if (!checkSumAdjusted) {
            throw new Error("Could not find head table with checkSum to adjust.");
          }
          return sfntTable;
        }
        var sfnt_default = { make: makeSfntTable, fontToTable: fontToSfntTable, computeCheckSum };
        function searchTag(arr, tag) {
          let imin = 0;
          let imax = arr.length - 1;
          while (imin <= imax) {
            const imid = imin + imax >>> 1;
            const val = arr[imid].tag;
            if (val === tag) {
              return imid;
            } else if (val < tag) {
              imin = imid + 1;
            } else {
              imax = imid - 1;
            }
          }
          return -imin - 1;
        }
        function binSearch(arr, value) {
          let imin = 0;
          let imax = arr.length - 1;
          while (imin <= imax) {
            const imid = imin + imax >>> 1;
            const val = arr[imid];
            if (val === value) {
              return imid;
            } else if (val < value) {
              imin = imid + 1;
            } else {
              imax = imid - 1;
            }
          }
          return -imin - 1;
        }
        function searchRange(ranges, value) {
          let range;
          let imin = 0;
          let imax = ranges.length - 1;
          while (imin <= imax) {
            const imid = imin + imax >>> 1;
            range = ranges[imid];
            const start = range.start;
            if (start === value) {
              return range;
            } else if (start < value) {
              imin = imid + 1;
            } else {
              imax = imid - 1;
            }
          }
          if (imin > 0) {
            range = ranges[imin - 1];
            if (value > range.end) return 0;
            return range;
          }
        }
        function Layout(font, tableName) {
          this.font = font;
          this.tableName = tableName;
        }
        Layout.prototype = {
          /**
           * Binary search an object by "tag" property
           * @instance
           * @function searchTag
           * @memberof opentype.Layout
           * @param  {Array} arr
           * @param  {string} tag
           * @return {number}
           */
          searchTag,
          /**
           * Binary search in a list of numbers
           * @instance
           * @function binSearch
           * @memberof opentype.Layout
           * @param  {Array} arr
           * @param  {number} value
           * @return {number}
           */
          binSearch,
          /**
           * Get or create the Layout table (GSUB, GPOS etc).
           * @param  {boolean} create - Whether to create a new one.
           * @return {Object} The GSUB or GPOS table.
           */
          getTable: function(create) {
            let layout = this.font.tables[this.tableName];
            if (!layout && create) {
              layout = this.font.tables[this.tableName] = this.createDefaultTable();
            }
            return layout;
          },
          /**
           * Returns all scripts in the substitution table.
           * @instance
           * @return {Array}
           */
          getScriptNames: function() {
            let layout = this.getTable();
            if (!layout) {
              return [];
            }
            return layout.scripts.map(function(script) {
              return script.tag;
            });
          },
          /**
           * Returns the best bet for a script name.
           * Returns 'DFLT' if it exists.
           * If not, returns 'latn' if it exists.
           * If neither exist, returns undefined.
           */
          getDefaultScriptName: function() {
            let layout = this.getTable();
            if (!layout) {
              return;
            }
            let hasLatn = false;
            for (let i = 0; i < layout.scripts.length; i++) {
              const name = layout.scripts[i].tag;
              if (name === "DFLT") return name;
              if (name === "latn") hasLatn = true;
            }
            if (hasLatn) return "latn";
          },
          /**
           * Returns all LangSysRecords in the given script.
           * @instance
           * @param {string} [script='DFLT']
           * @param {boolean} create - forces the creation of this script table if it doesn't exist.
           * @return {Object} An object with tag and script properties.
           */
          getScriptTable: function(script, create) {
            const layout = this.getTable(create);
            if (layout) {
              script = script || "DFLT";
              const scripts = layout.scripts;
              const pos = searchTag(layout.scripts, script);
              if (pos >= 0) {
                return scripts[pos].script;
              } else if (create) {
                const scr = {
                  tag: script,
                  script: {
                    defaultLangSys: { reserved: 0, reqFeatureIndex: 65535, featureIndexes: [] },
                    langSysRecords: []
                  }
                };
                scripts.splice(-1 - pos, 0, scr);
                return scr.script;
              }
            }
          },
          /**
           * Returns a language system table
           * @instance
           * @param {string} [script='DFLT']
           * @param {string} [language='dlft']
           * @param {boolean} create - forces the creation of this langSysTable if it doesn't exist.
           * @return {Object}
           */
          getLangSysTable: function(script, language, create) {
            const scriptTable = this.getScriptTable(script, create);
            if (scriptTable) {
              if (!language || language === "dflt" || language === "DFLT") {
                return scriptTable.defaultLangSys;
              }
              const pos = searchTag(scriptTable.langSysRecords, language);
              if (pos >= 0) {
                return scriptTable.langSysRecords[pos].langSys;
              } else if (create) {
                const langSysRecord = {
                  tag: language,
                  langSys: { reserved: 0, reqFeatureIndex: 65535, featureIndexes: [] }
                };
                scriptTable.langSysRecords.splice(-1 - pos, 0, langSysRecord);
                return langSysRecord.langSys;
              }
            }
          },
          /**
           * Get a specific feature table.
           * @instance
           * @param {string} [script='DFLT']
           * @param {string} [language='dlft']
           * @param {string} feature - One of the codes listed at https://www.microsoft.com/typography/OTSPEC/featurelist.htm
           * @param {boolean} create - forces the creation of the feature table if it doesn't exist.
           * @return {Object}
           */
          getFeatureTable: function(script, language, feature, create) {
            const langSysTable2 = this.getLangSysTable(script, language, create);
            if (langSysTable2) {
              let featureRecord;
              const featIndexes = langSysTable2.featureIndexes;
              const allFeatures = this.font.tables[this.tableName].features;
              for (let i = 0; i < featIndexes.length; i++) {
                featureRecord = allFeatures[featIndexes[i]];
                if (featureRecord.tag === feature) {
                  return featureRecord.feature;
                }
              }
              if (create) {
                const index = allFeatures.length;
                check_default.assert(index === 0 || feature >= allFeatures[index - 1].tag, "Features must be added in alphabetical order.");
                featureRecord = {
                  tag: feature,
                  feature: { params: 0, lookupListIndexes: [] }
                };
                allFeatures.push(featureRecord);
                featIndexes.push(index);
                return featureRecord.feature;
              }
            }
          },
          /**
           * Get the lookup tables of a given type for a script/language/feature.
           * @instance
           * @param {string} [script='DFLT']
           * @param {string} [language='dlft']
           * @param {string} feature - 4-letter feature code
           * @param {number} lookupType - 1 to 9
           * @param {boolean} create - forces the creation of the lookup table if it doesn't exist, with no subtables.
           * @return {Object[]}
           */
          getLookupTables: function(script, language, feature, lookupType, create) {
            const featureTable = this.getFeatureTable(script, language, feature, create);
            const tables = [];
            if (featureTable) {
              let lookupTable;
              const lookupListIndexes = featureTable.lookupListIndexes;
              const allLookups = this.font.tables[this.tableName].lookups;
              for (let i = 0; i < lookupListIndexes.length; i++) {
                lookupTable = allLookups[lookupListIndexes[i]];
                if (lookupTable.lookupType === lookupType) {
                  tables.push(lookupTable);
                }
              }
              if (tables.length === 0 && create) {
                lookupTable = {
                  lookupType,
                  lookupFlag: 0,
                  subtables: [],
                  markFilteringSet: void 0
                };
                const index = allLookups.length;
                allLookups.push(lookupTable);
                lookupListIndexes.push(index);
                return [lookupTable];
              }
            }
            return tables;
          },
          /**
           * Find a glyph in a class definition table
           * https://docs.microsoft.com/en-us/typography/opentype/spec/chapter2#class-definition-table
           * @param {object} classDefTable - an OpenType Layout class definition table
           * @param {number} glyphIndex - the index of the glyph to find
           * @returns {number} -1 if not found
           */
          getGlyphClass: function(classDefTable, glyphIndex) {
            switch (classDefTable.format) {
              case 1: {
                if (classDefTable.startGlyph <= glyphIndex && glyphIndex < classDefTable.startGlyph + classDefTable.classes.length) {
                  return classDefTable.classes[glyphIndex - classDefTable.startGlyph];
                }
                return 0;
              }
              case 2: {
                const range = searchRange(classDefTable.ranges, glyphIndex);
                return range ? range.classId : 0;
              }
            }
          },
          /**
           * Find a glyph in a coverage table
           * https://docs.microsoft.com/en-us/typography/opentype/spec/chapter2#coverage-table
           * @param {object} coverageTable - an OpenType Layout coverage table
           * @param {number} glyphIndex - the index of the glyph to find
           * @returns {number} -1 if not found
           */
          getCoverageIndex: function(coverageTable, glyphIndex) {
            switch (coverageTable.format) {
              case 1: {
                const index = binSearch(coverageTable.glyphs, glyphIndex);
                return index >= 0 ? index : -1;
              }
              case 2: {
                const range = searchRange(coverageTable.ranges, glyphIndex);
                return range ? range.index + glyphIndex - range.start : -1;
              }
            }
          },
          /**
           * Returns the list of glyph indexes of a coverage table.
           * Format 1: the list is stored raw
           * Format 2: compact list as range records.
           * @instance
           * @param  {Object} coverageTable
           * @return {Array}
           */
          expandCoverage: function(coverageTable) {
            if (coverageTable.format === 1) {
              return coverageTable.glyphs;
            } else {
              const glyphs = [];
              const ranges = coverageTable.ranges;
              for (let i = 0; i < ranges.length; i++) {
                const range = ranges[i];
                const start = range.start;
                const end = range.end;
                for (let j = start; j <= end; j++) {
                  glyphs.push(j);
                }
              }
              return glyphs;
            }
          }
        };
        var layout_default = Layout;
        function Position(font) {
          layout_default.call(this, font, "gpos");
        }
        Position.prototype = layout_default.prototype;
        Position.prototype.init = function() {
          const script = this.getDefaultScriptName();
          this.defaultKerningTables = this.getKerningTables(script);
        };
        Position.prototype.getKerningValue = function(kerningLookups, leftIndex, rightIndex) {
          for (let i = 0; i < kerningLookups.length; i++) {
            const subtables = kerningLookups[i].subtables;
            for (let j = 0; j < subtables.length; j++) {
              const subtable = subtables[j];
              const covIndex = this.getCoverageIndex(subtable.coverage, leftIndex);
              if (covIndex < 0) continue;
              switch (subtable.posFormat) {
                case 1: {
                  let pairSet = subtable.pairSets[covIndex];
                  for (let k = 0; k < pairSet.length; k++) {
                    let pair = pairSet[k];
                    if (pair.secondGlyph === rightIndex) {
                      return pair.value1 && pair.value1.xAdvance || 0;
                    }
                  }
                  break;
                }
                case 2: {
                  const class1 = this.getGlyphClass(subtable.classDef1, leftIndex);
                  const class2 = this.getGlyphClass(subtable.classDef2, rightIndex);
                  const pair = subtable.classRecords[class1][class2];
                  return pair.value1 && pair.value1.xAdvance || 0;
                }
              }
            }
          }
          return 0;
        };
        Position.prototype.getKerningTables = function(script, language) {
          if (this.font.tables.gpos) {
            return this.getLookupTables(script, language, "kern", 2);
          }
        };
        var position_default = Position;
        function arraysEqual(ar1, ar2) {
          const n = ar1.length;
          if (n !== ar2.length) {
            return false;
          }
          for (let i = 0; i < n; i++) {
            if (ar1[i] !== ar2[i]) {
              return false;
            }
          }
          return true;
        }
        function binarySearch(array, key, value) {
          let low = 0, high = array.length - 1;
          let result = null;
          while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            const record = array[mid];
            const recordValue = record[key];
            if (recordValue < value) {
              low = mid + 1;
            } else if (recordValue > value) {
              high = mid - 1;
            } else {
              result = record;
              break;
            }
          }
          return result;
        }
        function binarySearchIndex(array, key, value) {
          let low = 0, high = array.length - 1;
          while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            const element = array[mid];
            if (element[key] < value) {
              low = mid + 1;
            } else if (element[key] > value) {
              high = mid - 1;
            } else {
              return mid;
            }
          }
          return -1;
        }
        function binarySearchInsert(array, key, value) {
          let low = 0, high = array.length;
          const compare = (a, b) => a[key] - b[key];
          while (low < high) {
            const mid = low + high >>> 1;
            if (compare(array[mid], value) < 0) low = mid + 1;
            else high = mid;
          }
          array.splice(low, 0, value);
          return low;
        }
        function isGzip(buf) {
          return buf[0] === 31 && buf[1] === 139 && buf[2] === 8;
        }
        function unGzip(gzip) {
          const data2 = new DataView(gzip.buffer, gzip.byteOffset, gzip.byteLength);
          let start = 10;
          const end = gzip.byteLength - 8;
          const flg = data2.getInt8(3);
          if (flg & 4) {
            start += 2 + data2.getUint16(start, true);
          }
          if (flg & 8) {
            while (start < end) if (gzip[start++] === 0) break;
          }
          if (flg & 16) {
            while (start < end) if (gzip[start++] === 0) break;
          }
          if (flg & 2) {
            start += 2;
          }
          if (start >= end) throw new Error("Can't find compressed blocks");
          const isize = data2.getUint32(data2.byteLength - 4, true);
          return tinf_uncompress(gzip.subarray(start, end), new Uint8Array(isize));
        }
        function copyPoint(p) {
          return {
            x: p.x,
            y: p.y,
            onCurve: p.onCurve,
            lastPointOfContour: p.lastPointOfContour
          };
        }
        function copyComponent(c) {
          return {
            glyphIndex: c.glyphIndex,
            xScale: c.xScale,
            scale01: c.scale01,
            scale10: c.scale10,
            yScale: c.yScale,
            dx: c.dx,
            dy: c.dy
          };
        }
        function Substitution(font) {
          layout_default.call(this, font, "gsub");
        }
        function getSubstFormat(lookupTable, format, defaultSubtable) {
          const subtables = lookupTable.subtables;
          for (let i = 0; i < subtables.length; i++) {
            const subtable = subtables[i];
            if (subtable.substFormat === format) {
              return subtable;
            }
          }
          if (defaultSubtable) {
            subtables.push(defaultSubtable);
            return defaultSubtable;
          }
          return void 0;
        }
        Substitution.prototype = layout_default.prototype;
        Substitution.prototype.createDefaultTable = function() {
          return {
            version: 1,
            scripts: [{
              tag: "DFLT",
              script: {
                defaultLangSys: { reserved: 0, reqFeatureIndex: 65535, featureIndexes: [] },
                langSysRecords: []
              }
            }],
            features: [],
            lookups: []
          };
        };
        Substitution.prototype.getSingle = function(feature, script, language) {
          const substitutions = [];
          const lookupTables = this.getLookupTables(script, language, feature, 1);
          for (let idx = 0; idx < lookupTables.length; idx++) {
            const subtables = lookupTables[idx].subtables;
            for (let i = 0; i < subtables.length; i++) {
              const subtable = subtables[i];
              const glyphs = this.expandCoverage(subtable.coverage);
              let j;
              if (subtable.substFormat === 1) {
                const delta = subtable.deltaGlyphId;
                for (j = 0; j < glyphs.length; j++) {
                  const glyph = glyphs[j];
                  substitutions.push({ sub: glyph, by: glyph + delta });
                }
              } else {
                const substitute = subtable.substitute;
                for (j = 0; j < glyphs.length; j++) {
                  substitutions.push({ sub: glyphs[j], by: substitute[j] });
                }
              }
            }
          }
          return substitutions;
        };
        Substitution.prototype.getMultiple = function(feature, script, language) {
          const substitutions = [];
          const lookupTables = this.getLookupTables(script, language, feature, 2);
          for (let idx = 0; idx < lookupTables.length; idx++) {
            const subtables = lookupTables[idx].subtables;
            for (let i = 0; i < subtables.length; i++) {
              const subtable = subtables[i];
              const glyphs = this.expandCoverage(subtable.coverage);
              let j;
              for (j = 0; j < glyphs.length; j++) {
                const glyph = glyphs[j];
                const replacements = subtable.sequences[j];
                substitutions.push({ sub: glyph, by: replacements });
              }
            }
          }
          return substitutions;
        };
        Substitution.prototype.getAlternates = function(feature, script, language) {
          const alternates = [];
          const lookupTables = this.getLookupTables(script, language, feature, 3);
          for (let idx = 0; idx < lookupTables.length; idx++) {
            const subtables = lookupTables[idx].subtables;
            for (let i = 0; i < subtables.length; i++) {
              const subtable = subtables[i];
              const glyphs = this.expandCoverage(subtable.coverage);
              const alternateSets = subtable.alternateSets;
              for (let j = 0; j < glyphs.length; j++) {
                alternates.push({ sub: glyphs[j], by: alternateSets[j] });
              }
            }
          }
          return alternates;
        };
        Substitution.prototype.getLigatures = function(feature, script, language) {
          const ligatures = [];
          const lookupTables = this.getLookupTables(script, language, feature, 4);
          for (let idx = 0; idx < lookupTables.length; idx++) {
            const subtables = lookupTables[idx].subtables;
            for (let i = 0; i < subtables.length; i++) {
              const subtable = subtables[i];
              const glyphs = this.expandCoverage(subtable.coverage);
              const ligatureSets = subtable.ligatureSets;
              for (let j = 0; j < glyphs.length; j++) {
                const startGlyph = glyphs[j];
                const ligSet = ligatureSets[j];
                for (let k = 0; k < ligSet.length; k++) {
                  const lig = ligSet[k];
                  ligatures.push({
                    sub: [startGlyph].concat(lig.components),
                    by: lig.ligGlyph
                  });
                }
              }
            }
          }
          return ligatures;
        };
        Substitution.prototype.addSingle = function(feature, substitution, script, language) {
          const lookupTable = this.getLookupTables(script, language, feature, 1, true)[0];
          const subtable = getSubstFormat(lookupTable, 2, {
            // lookup type 1 subtable, format 2, coverage format 1
            substFormat: 2,
            coverage: { format: 1, glyphs: [] },
            substitute: []
          });
          check_default.assert(subtable.coverage.format === 1, "Single: unable to modify coverage table format " + subtable.coverage.format);
          const coverageGlyph = substitution.sub;
          let pos = this.binSearch(subtable.coverage.glyphs, coverageGlyph);
          if (pos < 0) {
            pos = -1 - pos;
            subtable.coverage.glyphs.splice(pos, 0, coverageGlyph);
            subtable.substitute.splice(pos, 0, 0);
          }
          subtable.substitute[pos] = substitution.by;
        };
        Substitution.prototype.addMultiple = function(feature, substitution, script, language) {
          check_default.assert(substitution.by instanceof Array && substitution.by.length > 1, 'Multiple: "by" must be an array of two or more ids');
          const lookupTable = this.getLookupTables(script, language, feature, 2, true)[0];
          const subtable = getSubstFormat(lookupTable, 1, {
            // lookup type 2 subtable, format 1, coverage format 1
            substFormat: 1,
            coverage: { format: 1, glyphs: [] },
            sequences: []
          });
          check_default.assert(subtable.coverage.format === 1, "Multiple: unable to modify coverage table format " + subtable.coverage.format);
          const coverageGlyph = substitution.sub;
          let pos = this.binSearch(subtable.coverage.glyphs, coverageGlyph);
          if (pos < 0) {
            pos = -1 - pos;
            subtable.coverage.glyphs.splice(pos, 0, coverageGlyph);
            subtable.sequences.splice(pos, 0, 0);
          }
          subtable.sequences[pos] = substitution.by;
        };
        Substitution.prototype.addAlternate = function(feature, substitution, script, language) {
          const lookupTable = this.getLookupTables(script, language, feature, 3, true)[0];
          const subtable = getSubstFormat(lookupTable, 1, {
            // lookup type 3 subtable, format 1, coverage format 1
            substFormat: 1,
            coverage: { format: 1, glyphs: [] },
            alternateSets: []
          });
          check_default.assert(subtable.coverage.format === 1, "Alternate: unable to modify coverage table format " + subtable.coverage.format);
          const coverageGlyph = substitution.sub;
          let pos = this.binSearch(subtable.coverage.glyphs, coverageGlyph);
          if (pos < 0) {
            pos = -1 - pos;
            subtable.coverage.glyphs.splice(pos, 0, coverageGlyph);
            subtable.alternateSets.splice(pos, 0, 0);
          }
          subtable.alternateSets[pos] = substitution.by;
        };
        Substitution.prototype.addLigature = function(feature, ligature, script, language) {
          const lookupTable = this.getLookupTables(script, language, feature, 4, true)[0];
          let subtable = lookupTable.subtables[0];
          if (!subtable) {
            subtable = {
              // lookup type 4 subtable, format 1, coverage format 1
              substFormat: 1,
              coverage: { format: 1, glyphs: [] },
              ligatureSets: []
            };
            lookupTable.subtables[0] = subtable;
          }
          check_default.assert(subtable.coverage.format === 1, "Ligature: unable to modify coverage table format " + subtable.coverage.format);
          const coverageGlyph = ligature.sub[0];
          const ligComponents = ligature.sub.slice(1);
          const ligatureTable = {
            ligGlyph: ligature.by,
            components: ligComponents
          };
          let pos = this.binSearch(subtable.coverage.glyphs, coverageGlyph);
          if (pos >= 0) {
            const ligatureSet = subtable.ligatureSets[pos];
            for (let i = 0; i < ligatureSet.length; i++) {
              if (arraysEqual(ligatureSet[i].components, ligComponents)) {
                return;
              }
            }
            ligatureSet.push(ligatureTable);
          } else {
            pos = -1 - pos;
            subtable.coverage.glyphs.splice(pos, 0, coverageGlyph);
            subtable.ligatureSets.splice(pos, 0, [ligatureTable]);
          }
        };
        Substitution.prototype.getFeature = function(feature, script, language) {
          if (/ss\d\d/.test(feature)) {
            return this.getSingle(feature, script, language);
          }
          switch (feature) {
            case "aalt":
            case "salt":
              return this.getSingle(feature, script, language).concat(this.getAlternates(feature, script, language));
            case "dlig":
            case "liga":
            case "rlig":
              return this.getLigatures(feature, script, language);
            case "ccmp":
              return this.getMultiple(feature, script, language).concat(this.getLigatures(feature, script, language));
            case "stch":
              return this.getMultiple(feature, script, language);
          }
          return void 0;
        };
        Substitution.prototype.add = function(feature, sub, script, language) {
          if (/ss\d\d/.test(feature)) {
            return this.addSingle(feature, sub, script, language);
          }
          switch (feature) {
            case "aalt":
            case "salt":
              if (typeof sub.by === "number") {
                return this.addSingle(feature, sub, script, language);
              }
              return this.addAlternate(feature, sub, script, language);
            case "dlig":
            case "liga":
            case "rlig":
              return this.addLigature(feature, sub, script, language);
            case "ccmp":
              if (sub.by instanceof Array) {
                return this.addMultiple(feature, sub, script, language);
              }
              return this.addLigature(feature, sub, script, language);
          }
          return void 0;
        };
        var substitution_default = Substitution;
        var PaletteManager = class {
          // private properties don't work with reify
          // @TODO: refactor once we migrated to ES6 modules, see https://github.com/opentypejs/opentype.js/pull/579
          // #font = null;
          /**
           * @type {integer} CPAL color used to (pre)fill unset colors in a palette.
           * Format 0xBBGGRRAA
           */
          // defaultValue = 0x000000FF;
          /**
           * 
           * @param {opentype.Font} font 
           */
          constructor(font) {
            this.defaultValue = 255;
            this.font = font;
          }
          /**
           * Returns the font's cpal table object if present
           * @returns {Object}
           */
          cpal() {
            if (this.font.tables && this.font.tables.cpal) {
              return this.font.tables.cpal;
            }
            return false;
          }
          /**
           * Returns an array of arrays of color values for each palette, optionally in a specified color format
           * @param {string} colorFormat 
           * @returns {Array<Array>}
           */
          getAll(colorFormat) {
            const palettes = [];
            const cpal = this.cpal();
            if (!cpal) return palettes;
            for (let i = 0; i < cpal.colorRecordIndices.length; i++) {
              const startIndex = cpal.colorRecordIndices[i];
              const paletteColors = [];
              for (let j = startIndex; j < startIndex + cpal.numPaletteEntries; j++) {
                paletteColors.push(formatColor(cpal.colorRecords[j], colorFormat || "hexa"));
              }
              palettes.push(paletteColors);
            }
            return palettes;
          }
          /**
           * Converts a color value string or array of color value strings to CPAL integer color value(s)
           * @param {string|Array<string></string>} color 
           * @returns {integer}
           */
          toCPALcolor(color) {
            if (Array.isArray(color)) {
              return color.map((color2) => parseColor(color2, "raw"));
            }
            return parseColor(color, "raw");
          }
          /**
           * Fills a set of palette colors (from palette index, or a provided array of CPAL color values) with a set of colors, falling back to the default color value, until a given count
           * @param {Array<string>|integer} palette Palette index integer or Array of colors to be filled
           * @param {Array<string|integer>} colors Colors to fill the palette with
           * @param {integer} _colorCount Number of colors to fill the palette with, defaults to the value of the numPaletteEntries field. Used internally by extend() and shouldn't be set manually
           * @returns 
           */
          fillPalette(palette, colors = [], _colorCount = this.cpal().numPaletteEntries) {
            palette = Number.isInteger(palette) ? this.get(palette, "raw") : palette;
            return Object.assign(Array(_colorCount).fill(this.defaultValue), this.toCPALcolor(palette).concat(this.toCPALcolor(colors)));
          }
          /**
           * Extend existing palettes and numPaletteEntries by a number of color slots
           * @param {integer} num number of additional color slots to add to all palettes
           */
          extend(num) {
            if (this.ensureCPAL(Array(num).fill(this.defaultValue))) {
              return;
            }
            const cpal = this.cpal();
            const newCount = cpal.numPaletteEntries + num;
            const palettes = this.getAll().map((palette) => this.fillPalette(palette, [], newCount));
            cpal.numPaletteEntries = newCount;
            cpal.colorRecords = this.toCPALcolor(palettes.flat());
            this.updateIndices();
          }
          /**
           * Get a specific palette by its zero-based index
           * @param {integer} paletteIndex 
           * @param {string} [colorFormat='hexa']
           * @returns {Array}
           */
          get(paletteIndex, colorFormat = "hexa") {
            return this.getAll(colorFormat)[paletteIndex] || null;
          }
          /**
           * Get a color from a specific palette by its zero-based index
           * @param {integer} index 
           * @param {integer} paletteIndex
           * @param {string} [colorFormat ='hexa']
           * @returns 
           */
          getColor(index, paletteIndex = 0, colorFormat = "hexa") {
            return getPaletteColor(this.font, index, paletteIndex, colorFormat);
          }
          /**
           * Set one or more colors on a specific palette by its zero-based index
           * @param {integer} index zero-based color index to start filling from
           * @param {string|integer|Array<string|integer>} color color value or array of color values
           * @param {integer} paletteIndex
           * @returns 
           */
          setColor(index, colors, paletteIndex = 0) {
            index = parseInt(index);
            paletteIndex = parseInt(paletteIndex);
            let palettes = this.getAll("raw");
            let palette = palettes[paletteIndex];
            if (!palette) {
              throw Error(`paletteIndex ${paletteIndex} out of range`);
            }
            const cpal = this.cpal();
            const colorCount = cpal.numPaletteEntries;
            if (!Array.isArray(colors)) {
              colors = [colors];
            }
            if (colors.length + index > colorCount) {
              this.extend(colors.length + index - colorCount);
              palettes = this.getAll("raw");
              palette = palettes[paletteIndex];
            }
            for (let i = 0; i < colors.length; i++) {
              palette[i + index] = this.toCPALcolor(colors[i]);
            }
            cpal.colorRecords = palettes.flat();
            this.updateIndices();
          }
          /**
           * Add a new palette. 
           * @param {Array} colors (optional) colors to add to the palette, differences to existing palettes will be filled with the defaultValue.
           * @returns 
           */
          add(colors) {
            if (this.ensureCPAL(colors)) {
              return;
            }
            const cpal = this.cpal();
            const colorCount = cpal.numPaletteEntries;
            if (colors && colors.length) {
              colors = this.toCPALcolor(colors);
              if (colors.length > colorCount) {
                this.extend(colors.length - colorCount);
              } else if (colors.length < colorCount) {
                colors = this.fillPalette(colors);
              }
              cpal.colorRecordIndices.push(cpal.colorRecords.length);
              cpal.colorRecords.push(...colors);
            } else {
              cpal.colorRecordIndices.push(cpal.colorRecords.length);
              cpal.colorRecords.push(...Array(colorCount).fill(this.defaultValue));
            }
          }
          /**
           * deletes a palette by its zero-based index
           * @param {integer} paletteIndex 
           */
          delete(paletteIndex) {
            const palettes = this.getAll("raw");
            delete palettes[paletteIndex];
            const cpal = this.cpal();
            cpal.colorRecordIndices.pop();
            cpal.colorRecords = palettes.flat();
          }
          /**
           * Deletes a specific color index in all palettes and updates all layers using that color with the replacement index
           * @param {integer} colorIndex index of the color that should be deleted
           * @param {integer} replacementIndex index (according to the palette before deletion) of the color to replace in layers using the color to be to deleted
           */
          deleteColor(colorIndex, replacementIndex) {
            if (colorIndex === replacementIndex) {
              throw Error("replacementIndex cannot be the same as colorIndex");
            }
            const cpal = this.cpal();
            const palettes = this.getAll("raw");
            const updatedPalettes = [];
            if (replacementIndex > cpal.numPaletteEntries - 1) {
              throw Error(`Replacement index out of range: numPaletteEntries after deletion: ${cpal.numPaletteEntries - 1}, replacementIndex: ${replacementIndex})`);
            }
            for (let i = 0; i < palettes.length; i++) {
              const palette = palettes[i];
              const updatedPalette = palette.filter((color, index) => index !== colorIndex);
              updatedPalettes.push(updatedPalette);
            }
            const colrTable = this.font.tables.colr;
            if (colrTable) {
              const layerRecords = colrTable.layerRecords;
              for (let i = 0; i < layerRecords.length; i++) {
                const currentIndex = layerRecords[i].paletteIndex;
                if (currentIndex > colorIndex) {
                  const shiftAmount = 1;
                  layerRecords[i].paletteIndex -= shiftAmount;
                } else if (currentIndex === colorIndex) {
                  let replacementShift = 0;
                  for (let j = 0; j < palettes.length; j++) {
                    if (replacementIndex > colorIndex && replacementIndex <= colorIndex + palettes[j].length) {
                      replacementShift++;
                      break;
                    }
                  }
                  layerRecords[i].paletteIndex = replacementIndex - replacementShift;
                }
              }
              this.font.tables.colr = {
                ...colrTable,
                layerRecords
              };
            }
            const flattenedPalettes = updatedPalettes.flat();
            for (let i = 0; i < palettes.length; i++) {
              cpal.colorRecordIndices[i] -= i;
            }
            cpal.numPaletteEntries = Math.max(0, cpal.numPaletteEntries - 1);
            cpal.colorRecords = this.toCPALcolor(flattenedPalettes);
          }
          /**
           * Makes sure that the CPAL table exists and is populated with default values.
           * @param {Array} colors (optional) colors to populate on creation
           * @returns {Boolean} true if it was created, false if it already existed.
           */
          ensureCPAL(colors) {
            if (!this.cpal()) {
              if (!colors || !colors.length) {
                colors = [this.defaultValue];
              } else {
                colors = this.toCPALcolor(colors);
              }
              this.font.tables.cpal = {
                version: 0,
                numPaletteEntries: colors.length,
                colorRecords: colors,
                colorRecordIndices: [0]
              };
              return true;
            }
            return false;
          }
          /**
           * Mainly used internally. Recalculates the colorRecordIndices array based on the numPaletteEntries and number of palettes
           */
          updateIndices() {
            const cpal = this.cpal();
            const paletteCount = Math.ceil(cpal.colorRecords.length / cpal.numPaletteEntries);
            cpal.colorRecordIndices = [];
            for (let i = 0; i < paletteCount; i++) {
              cpal.colorRecordIndices.push(i * cpal.numPaletteEntries);
            }
          }
        };
        var LayerManager = class {
          // private properties don't work with reify
          // @TODO: refactor once we migrated to ES6 modules, see https://github.com/opentypejs/opentype.js/pull/579
          // #font = null;
          constructor(font) {
            this.font = font;
          }
          /**
           * Mainly used internally. Ensures that the COLR table exists and is populated with default values
           * @returns the LayerManager's font instance for chaining
           */
          ensureCOLR() {
            if (!this.font.tables.colr) {
              this.font.tables.colr = {
                version: 0,
                baseGlyphRecords: [],
                layerRecords: []
              };
            }
            return this.font;
          }
          /**
           * Gets the layers for a specific glyph
           * @param {integer} glyphIndex
           * @returns {Array<Object>} array of layer objects {glyph, paletteIndex}
           */
          get(glyphIndex) {
            const font = this.font;
            const layers = [];
            const colr = font.tables.colr;
            const cpal = font.tables.cpal;
            if (!colr || !cpal) {
              return layers;
            }
            const baseGlyph = binarySearch(colr.baseGlyphRecords, "glyphID", glyphIndex);
            if (!baseGlyph) {
              return layers;
            }
            const firstIndex = baseGlyph.firstLayerIndex;
            const numLayers = baseGlyph.numLayers;
            for (let l = 0; l < numLayers; l++) {
              const layer = colr.layerRecords[firstIndex + l];
              layers.push({
                glyph: font.glyphs.get(layer.glyphID),
                paletteIndex: layer.paletteIndex
              });
            }
            return layers;
          }
          /**
           * Adds one or more layers to a glyph, at the end or at a specific position.
           * @param {integer} glyphIndex glyph index to add the layer(s) to.
           * @param {Array|Object} layers layer object {glyph, paletteIndex}/{glyphID, paletteIndex} or array of layer objects.
           * @param {integer?} position position to insert the layers at (will default to adding at the end).
           */
          add(glyphIndex, layers, position) {
            const currentLayers = this.get(glyphIndex);
            layers = Array.isArray(layers) ? layers : [layers];
            if (position === void 0 || position === Infinity || position > currentLayers.length) {
              position = currentLayers.length;
            } else if (position < 0) {
              position = currentLayers.length + 1 + position % (currentLayers.length + 1);
              if (position >= currentLayers.length + 1) {
                position -= currentLayers.length + 1;
              }
            }
            const newLayers = [];
            for (let i = 0; i < position; i++) {
              const glyphID = Number.isInteger(currentLayers[i].glyph) ? currentLayers[i].glyph : currentLayers[i].glyph.index;
              newLayers.push({
                glyphID,
                paletteIndex: currentLayers[i].paletteIndex
              });
            }
            for (const layer of layers) {
              const glyphID = Number.isInteger(layer.glyph) ? layer.glyph : layer.glyph.index;
              newLayers.push({
                glyphID,
                paletteIndex: layer.paletteIndex
              });
            }
            for (let i = position; i < currentLayers.length; i++) {
              const glyphID = Number.isInteger(currentLayers[i].glyph) ? currentLayers[i].glyph : currentLayers[i].glyph.index;
              newLayers.push({
                glyphID,
                paletteIndex: currentLayers[i].paletteIndex
              });
            }
            this.updateColrTable(glyphIndex, newLayers);
          }
          /**
           * Sets a color glyph layer's paletteIndex property to a new index
           * @param {integer} glyphIndex glyph in the font by zero-based glyph index
           * @param {integer} layerIndex layer in the glyph by zero-based layer index
           * @param {integer} paletteIndex new color to set for the layer by zero-based index in any palette
           */
          setPaletteIndex(glyphIndex, layerIndex, paletteIndex) {
            let layers = this.get(glyphIndex);
            if (layers[layerIndex]) {
              layers = layers.map((layer, index) => ({
                glyphID: layer.glyph.index,
                paletteIndex: index === layerIndex ? paletteIndex : layer.paletteIndex
              }));
              this.updateColrTable(glyphIndex, layers);
            } else {
              console.error("Invalid layer index");
            }
          }
          /**
           * Removes one or more layers from a glyph.
           * @param {integer} glyphIndex glyph index to remove the layer(s) from
           * @param {integer} start index to remove the layer at
           * @param {integer?} end (optional) if provided, removes all layers from start index to (and including) end index
           */
          remove(glyphIndex, start, end = start) {
            let currentLayers = this.get(glyphIndex);
            currentLayers = currentLayers.map((layer) => ({
              glyphID: layer.glyph.index,
              paletteIndex: layer.paletteIndex
            }));
            currentLayers.splice(start, end - start + 1);
            this.updateColrTable(glyphIndex, currentLayers);
          }
          /**
           * Mainly used internally. Mainly used internally. Updates the colr table, adding a baseGlyphRecord if needed,
           * ensuring that it's inserted at the correct position, updating numLayers, and adjusting firstLayerIndex values
           * for all baseGlyphRecords according to any deletions or insertions.
           * @param {integer} glyphIndex 
           * @param {Array<Object>} layers array of layer objects {glyphID, paletteIndex}
           */
          updateColrTable(glyphIndex, layers) {
            this.ensureCOLR();
            const font = this.font;
            const colr = font.tables.colr;
            let index = binarySearchIndex(colr.baseGlyphRecords, "glyphID", glyphIndex);
            const addBaseGlyph = index === -1;
            if (addBaseGlyph) {
              const newBaseGlyphRecord = { glyphID: glyphIndex, firstLayerIndex: colr.layerRecords.length, numLayers: 0 };
              index = binarySearchInsert(colr.baseGlyphRecords, "glyphID", newBaseGlyphRecord);
            }
            const baseGlyphRecord = colr.baseGlyphRecords[index];
            const originalNumLayers = baseGlyphRecord.numLayers;
            const newNumLayers = layers.length;
            const layerDiff = newNumLayers - originalNumLayers;
            if (layerDiff > 0) {
              const newLayers = layers.slice(originalNumLayers).map((layer) => ({
                glyphID: layer.glyphID,
                paletteIndex: layer.paletteIndex
              }));
              colr.layerRecords.splice(baseGlyphRecord.firstLayerIndex + originalNumLayers, 0, ...newLayers);
            } else if (layerDiff < 0) {
              colr.layerRecords.splice(baseGlyphRecord.firstLayerIndex + newNumLayers, -layerDiff);
            }
            for (let i = 0; i < Math.min(originalNumLayers, newNumLayers); i++) {
              colr.layerRecords[baseGlyphRecord.firstLayerIndex + i] = {
                glyphID: layers[i].glyphID,
                paletteIndex: layers[i].paletteIndex
              };
            }
            baseGlyphRecord.numLayers = newNumLayers;
            if (layerDiff !== 0) {
              for (let i = 0; i < colr.baseGlyphRecords.length; i++) {
                const sibling = colr.baseGlyphRecords[i];
                if (i === index || sibling.firstLayerIndex < baseGlyphRecord.firstLayerIndex) continue;
                colr.baseGlyphRecords[i].firstLayerIndex += layerDiff;
              }
            }
          }
        };
        var SVGImageManager = class {
          /**
           * @param {opentype.Font} font
           */
          constructor(font) {
            this.font = font;
            this.cache = /* @__PURE__ */ new WeakMap();
          }
          /**
           * @param {number} glyphIndex
           * @returns {SvgImage | undefined}
           */
          get(glyphIndex) {
            const svgImageCacheEntry = this.getOrCreateSvgImageCacheEntry(glyphIndex);
            return svgImageCacheEntry && svgImageCacheEntry.image;
          }
          /**
           * @param {number} glyphIndex
           * @returns {Promise<SvgImage> | undefined}
           */
          getAsync(glyphIndex) {
            const svgImageCacheEntry = this.getOrCreateSvgImageCacheEntry(glyphIndex);
            return svgImageCacheEntry && svgImageCacheEntry.promise;
          }
          /**
           * @param {number} glyphIndex
           * @returns {SVGImageCacheEntry | undefined}
           */
          getOrCreateSvgImageCacheEntry(glyphIndex) {
            const svg = this.font.tables.svg;
            if (svg === void 0) return;
            const svgBuf = svg.get(glyphIndex);
            if (svgBuf === void 0) return;
            let svgDocCacheEntry = this.cache.get(svgBuf);
            if (svgDocCacheEntry === void 0) {
              svgDocCacheEntry = createSvgDocCacheEntry(svgBuf);
              this.cache.set(svgBuf, svgDocCacheEntry);
            }
            let svgImageCacheEntry = svgDocCacheEntry.images.get(glyphIndex);
            if (svgImageCacheEntry === void 0) {
              svgImageCacheEntry = createSvgImageCacheEntry(this.font, svgDocCacheEntry.template, glyphIndex);
              svgImageCacheEntry.promise.then((svgImage) => {
                svgImageCacheEntry.image = svgImage;
                if (typeof this.font.onGlyphUpdated === "function") {
                  try {
                    this.font.onGlyphUpdated(glyphIndex);
                  } catch (error) {
                    console.error("font.onGlyphUpdated", glyphIndex, error);
                  }
                }
              });
              svgDocCacheEntry.images.set(glyphIndex, svgImageCacheEntry);
            }
            return svgImageCacheEntry;
          }
        };
        function createSvgDocCacheEntry(svgBuf) {
          return {
            template: decodeSvgDocument(svgBuf).then(makeSvgTemplate),
            images: /* @__PURE__ */ new Map()
          };
        }
        function createSvgImageCacheEntry(font, svgTemplatePromise, glyphIndex) {
          return {
            promise: svgTemplatePromise.then((svgTemplate) => {
              let svgText;
              if (typeof svgTemplate === "string") {
                svgText = svgTemplate;
              } else {
                svgTemplate[4] = glyphIndex;
                svgText = svgTemplate.join("");
              }
              const svgImage = makeSvgImage(svgText, font.unitsPerEm);
              return svgImage.image.decode().then(() => svgImage);
            }),
            image: void 0
          };
        }
        var decodeSvgDocument = typeof DecompressionStream === "function" ? decodeSvgDocumentWithDecompressionStream : decodeSvgDocumentWithTinyInflate;
        function decodeSvgDocumentWithTinyInflate(buf) {
          try {
            return Promise.resolve(new TextDecoder().decode(isGzip(buf) ? unGzip(buf) : buf));
          } catch (error) {
            return Promise.reject(error);
          }
        }
        function decodeSvgDocumentWithDecompressionStream(buf) {
          if (isGzip(buf)) {
            return new Response(new Response(buf).body.pipeThrough(new DecompressionStream("gzip"))).text();
          }
          try {
            return Promise.resolve(new TextDecoder().decode(buf));
          } catch (error) {
            return Promise.reject(error);
          }
        }
        function makeSvgTemplate(text) {
          const documentStart = text.indexOf("<svg");
          const contentStart = text.indexOf(">", documentStart + 4) + 1;
          if (/ id=['"]glyph\d+['"]/.test(text.substring(documentStart, contentStart))) {
            return text;
          }
          const contentEnd = text.lastIndexOf("</svg>");
          return [
            text.substring(0, contentStart),
            "<defs>",
            text.substring(contentStart, contentEnd),
            '</defs><use href="#glyph',
            "",
            '"/>',
            text.substring(contentEnd)
          ];
        }
        function makeSvgImage(text, unitsPerEm) {
          const svgDocument = new DOMParser().parseFromString(text, "image/svg+xml");
          const svg = svgDocument.documentElement;
          const viewBoxVal = svg.viewBox.baseVal;
          const widthVal = svg.width.baseVal;
          const heightVal = svg.height.baseVal;
          let xScale = 1;
          let yScale = 1;
          if (viewBoxVal.width > 0 && viewBoxVal.height > 0) {
            if (widthVal.unitType === 1) {
              xScale = widthVal.valueInSpecifiedUnits / viewBoxVal.width;
              yScale = heightVal.unitType === 1 ? heightVal.valueInSpecifiedUnits / viewBoxVal.height : xScale;
            } else if (heightVal.unitType === 1) {
              yScale = heightVal.valueInSpecifiedUnits / viewBoxVal.height;
              xScale = yScale;
            } else if (unitsPerEm) {
              xScale = unitsPerEm / viewBoxVal.width;
              yScale = unitsPerEm / viewBoxVal.height;
            }
          }
          const div = document.createElement("div");
          div.style.position = "fixed";
          div.style.visibility = "hidden";
          div.appendChild(svg);
          document.body.appendChild(div);
          const bbox = svg.getBBox();
          document.body.removeChild(div);
          const leftSideBearing = (bbox.x - viewBoxVal.x) * xScale;
          const baseline = (viewBoxVal.y - bbox.y) * yScale;
          const width = bbox.width * xScale;
          const height = bbox.height * yScale;
          svg.setAttribute("viewBox", [bbox.x, bbox.y, bbox.width, bbox.height].join(" "));
          if (xScale !== 1) svg.setAttribute("width", width);
          if (yScale !== 1) svg.setAttribute("height", height);
          const image = new Image(width, height);
          image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.outerHTML);
          return { leftSideBearing, baseline, image };
        }
        var _resolving = /* @__PURE__ */ new WeakMap();
        function parseGlyphCoordinate(p, flag, previousValue, shortVectorBitMask, sameBitMask) {
          let v;
          if ((flag & shortVectorBitMask) > 0) {
            v = p.parseByte();
            if ((flag & sameBitMask) === 0) {
              v = -v;
            }
            v = previousValue + v;
          } else {
            if ((flag & sameBitMask) > 0) {
              v = previousValue;
            } else {
              v = previousValue + p.parseShort();
            }
          }
          return v;
        }
        function parseGlyph(glyph, data2, start) {
          const p = new parse_default.Parser(data2, start);
          glyph._numberOfContours = p.parseShort();
          glyph._xMin = p.parseShort();
          glyph._yMin = p.parseShort();
          glyph._xMax = p.parseShort();
          glyph._yMax = p.parseShort();
          let flags;
          let flag;
          if (glyph._numberOfContours > 0) {
            const endPointIndices = glyph.endPointIndices = [];
            for (let i = 0; i < glyph._numberOfContours; i += 1) {
              endPointIndices.push(p.parseUShort());
            }
            glyph.instructionLength = p.parseUShort();
            glyph.instructions = [];
            for (let i = 0; i < glyph.instructionLength; i += 1) {
              glyph.instructions.push(p.parseByte());
            }
            const numberOfCoordinates = endPointIndices[endPointIndices.length - 1] + 1;
            flags = [];
            for (let i = 0; i < numberOfCoordinates; i += 1) {
              flag = p.parseByte();
              flags.push(flag);
              if ((flag & 8) > 0) {
                const repeatCount = p.parseByte();
                for (let j = 0; j < repeatCount; j += 1) {
                  flags.push(flag);
                  i += 1;
                }
              }
            }
            check_default.argument(flags.length === numberOfCoordinates, "Bad flags.");
            if (endPointIndices.length > 0) {
              const points = [];
              let point;
              if (numberOfCoordinates > 0) {
                for (let i = 0; i < numberOfCoordinates; i += 1) {
                  flag = flags[i];
                  point = {};
                  point.onCurve = !!(flag & 1);
                  point.lastPointOfContour = endPointIndices.indexOf(i) >= 0;
                  points.push(point);
                }
                let px = 0;
                for (let i = 0; i < numberOfCoordinates; i += 1) {
                  flag = flags[i];
                  point = points[i];
                  point.x = parseGlyphCoordinate(p, flag, px, 2, 16);
                  px = point.x;
                }
                let py = 0;
                for (let i = 0; i < numberOfCoordinates; i += 1) {
                  flag = flags[i];
                  point = points[i];
                  point.y = parseGlyphCoordinate(p, flag, py, 4, 32);
                  py = point.y;
                }
              }
              glyph.points = points;
            } else {
              glyph.points = [];
            }
          } else if (glyph._numberOfContours === 0) {
            glyph.points = [];
          } else {
            glyph.isComposite = true;
            glyph.points = [];
            glyph.components = [];
            let moreComponents = true;
            while (moreComponents) {
              flags = p.parseUShort();
              const component = {
                glyphIndex: p.parseUShort(),
                xScale: 1,
                scale01: 0,
                scale10: 0,
                yScale: 1,
                dx: 0,
                dy: 0
              };
              if ((flags & 1) > 0) {
                if ((flags & 2) > 0) {
                  component.dx = p.parseShort();
                  component.dy = p.parseShort();
                } else {
                  component.matchedPoints = [p.parseUShort(), p.parseUShort()];
                }
              } else {
                if ((flags & 2) > 0) {
                  component.dx = p.parseChar();
                  component.dy = p.parseChar();
                } else {
                  component.matchedPoints = [p.parseByte(), p.parseByte()];
                }
              }
              if ((flags & 8) > 0) {
                component.xScale = component.yScale = p.parseF2Dot14();
              } else if ((flags & 64) > 0) {
                component.xScale = p.parseF2Dot14();
                component.yScale = p.parseF2Dot14();
              } else if ((flags & 128) > 0) {
                component.xScale = p.parseF2Dot14();
                component.scale01 = p.parseF2Dot14();
                component.scale10 = p.parseF2Dot14();
                component.yScale = p.parseF2Dot14();
              }
              glyph.components.push(component);
              moreComponents = !!(flags & 32);
            }
            if (flags & 256) {
              glyph.instructionLength = p.parseUShort();
              glyph.instructions = [];
              for (let i = 0; i < glyph.instructionLength; i += 1) {
                glyph.instructions.push(p.parseByte());
              }
            }
          }
        }
        function transformPoints(points, transform) {
          const newPoints = [];
          for (let i = 0; i < points.length; i += 1) {
            const pt = points[i];
            const newPt = {
              x: transform.xScale * pt.x + transform.scale10 * pt.y + transform.dx,
              y: transform.scale01 * pt.x + transform.yScale * pt.y + transform.dy,
              onCurve: pt.onCurve,
              lastPointOfContour: pt.lastPointOfContour
            };
            newPoints.push(newPt);
          }
          return newPoints;
        }
        function getContours(points) {
          const contours = [];
          let currentContour = [];
          for (let i = 0; i < points.length; i += 1) {
            const pt = points[i];
            currentContour.push(pt);
            if (pt.lastPointOfContour) {
              contours.push(currentContour);
              currentContour = [];
            }
          }
          check_default.argument(currentContour.length === 0, "There are still points left in the current contour.");
          return contours;
        }
        function getPath(points) {
          const p = new path_default();
          if (!points) {
            return p;
          }
          const contours = getContours(points);
          for (let contourIndex = 0; contourIndex < contours.length; ++contourIndex) {
            const contour = contours[contourIndex];
            let curr = contour[contour.length - 1];
            let next = contour[0];
            if (curr.onCurve) {
              p.moveTo(curr.x, curr.y);
            } else {
              if (next.onCurve) {
                p.moveTo(next.x, next.y);
              } else {
                const start = { x: (curr.x + next.x) * 0.5, y: (curr.y + next.y) * 0.5 };
                p.moveTo(start.x, start.y);
              }
            }
            for (let i = 0; i < contour.length; ++i) {
              curr = next;
              next = contour[(i + 1) % contour.length];
              if (curr.onCurve) {
                p.lineTo(curr.x, curr.y);
              } else {
                let next2 = next;
                if (!next.onCurve) {
                  next2 = { x: (curr.x + next.x) * 0.5, y: (curr.y + next.y) * 0.5 };
                }
                p.quadraticCurveTo(curr.x, curr.y, next2.x, next2.y);
              }
            }
            p.closePath();
          }
          return p;
        }
        function buildPath(glyphs, glyph) {
          if (glyph.isComposite) {
            if (!_resolving.has(glyphs)) {
              _resolving.set(glyphs, /* @__PURE__ */ new Set());
            }
            const resolving = _resolving.get(glyphs);
            resolving.add(glyph.index);
            try {
              for (let j = 0; j < glyph.components.length; j += 1) {
                const component = glyph.components[j];
                if (resolving.has(component.glyphIndex)) {
                  continue;
                }
                const componentGlyph = glyphs.get(component.glyphIndex);
                componentGlyph.getPath();
                if (componentGlyph.points) {
                  let transformedPoints;
                  if (component.matchedPoints === void 0) {
                    transformedPoints = transformPoints(componentGlyph.points, component);
                  } else {
                    if (component.matchedPoints[0] > glyph.points.length - 1 || component.matchedPoints[1] > componentGlyph.points.length - 1) {
                      throw Error("Matched points out of range in " + glyph.name);
                    }
                    const firstPt = glyph.points[component.matchedPoints[0]];
                    let secondPt = componentGlyph.points[component.matchedPoints[1]];
                    const transform = {
                      xScale: component.xScale,
                      scale01: component.scale01,
                      scale10: component.scale10,
                      yScale: component.yScale,
                      dx: 0,
                      dy: 0
                    };
                    secondPt = transformPoints([secondPt], transform)[0];
                    transform.dx = firstPt.x - secondPt.x;
                    transform.dy = firstPt.y - secondPt.y;
                    transformedPoints = transformPoints(componentGlyph.points, transform);
                  }
                  glyph.points = glyph.points.concat(transformedPoints);
                }
              }
            } finally {
              resolving.delete(glyph.index);
            }
          }
          return getPath(glyph.points);
        }
        function parseGlyfTableAll(data2, start, loca, font) {
          const glyphs = new glyphset_default.GlyphSet(font);
          for (let i = 0; i < loca.length - 1; i += 1) {
            const offset = loca[i];
            const nextOffset = loca[i + 1];
            if (offset !== nextOffset) {
              glyphs.push(i, glyphset_default.ttfGlyphLoader(font, i, parseGlyph, data2, start + offset, buildPath));
            } else {
              glyphs.push(i, glyphset_default.glyphLoader(font, i));
            }
          }
          return glyphs;
        }
        function parseGlyfTableOnLowMemory(data2, start, loca, font) {
          const glyphs = new glyphset_default.GlyphSet(font);
          font._push = function(i) {
            const offset = loca[i];
            const nextOffset = loca[i + 1];
            if (offset !== nextOffset) {
              glyphs.push(i, glyphset_default.ttfGlyphLoader(font, i, parseGlyph, data2, start + offset, buildPath));
            } else {
              glyphs.push(i, glyphset_default.glyphLoader(font, i));
            }
          };
          return glyphs;
        }
        function parseGlyfTable(data2, start, loca, font, opt) {
          if (opt.lowMemory)
            return parseGlyfTableOnLowMemory(data2, start, loca, font);
          else
            return parseGlyfTableAll(data2, start, loca, font);
        }
        var glyf_default = { getPath, parse: parseGlyfTable };
        var VariationProcessor = class {
          constructor(font) {
            this.font = font;
          }
          /**
           * Modifies a coords object to make sure that tags have a length of 4
           * @param {Object} coords - variation coordinates
           */
          normalizeCoordTags(coords) {
            for (const tag in coords) {
              if (tag.length < 4) {
                const padded = tag.padEnd(4, " ");
                coords[padded] === void 0 && (coords[padded] = coords[tag]);
                delete coords[tag];
              }
            }
          }
          /**
           * Normalizes the coordinates from the axis ranges to a range of -1 to 1.
           * @param {Object} coords - The coordinates object to normalize.
           * @returns {Array<number>} The normalized coordinates as an array
           */
          getNormalizedCoords(coords) {
            if (!coords) {
              coords = this.font.variation.get();
            }
            let normalized = [];
            this.normalizeCoordTags(coords);
            for (let i = 0; i < this.fvar().axes.length; i++) {
              const axis = this.fvar().axes[i];
              let tagValue = coords[axis.tag];
              if (tagValue === void 0) {
                tagValue = axis.defaultValue;
              }
              if (tagValue < axis.defaultValue) {
                normalized.push((tagValue - axis.defaultValue + Number.EPSILON) / (axis.defaultValue - axis.minValue + Number.EPSILON));
              } else {
                normalized.push((tagValue - axis.defaultValue + Number.EPSILON) / (axis.maxValue - axis.defaultValue + Number.EPSILON));
              }
            }
            if (this.avar()) {
              for (let i = 0; i < this.avar().axisSegmentMaps.length; i++) {
                let segment = this.avar().axisSegmentMaps[i];
                for (let j = 0; j < segment.axisValueMaps.length; j++) {
                  let pair = segment.axisValueMaps[j];
                  if (j >= 1 && normalized[i] < pair.fromCoordinate) {
                    let prev = segment.axisValueMaps[j - 1];
                    normalized[i] = ((normalized[i] - prev.fromCoordinate) * (pair.toCoordinate - prev.toCoordinate) + Number.EPSILON) / (pair.fromCoordinate - prev.fromCoordinate + Number.EPSILON) + prev.toCoordinate;
                    break;
                  }
                }
              }
            }
            return normalized;
          }
          /**
           * Interpolates points within a glyph if deltas are not provided for all points.
           * @param {Array<Object>} points - The points to be interpolated.
           * @param {Array<Object>} glyphPoints - Reference points from the glyph.
           * @param {Object} deltaMap - A map indicating which points have deltas.
           */
          interpolatePoints(points, glyphPoints, deltaMap) {
            if (points.length === 0) {
              return;
            }
            let pointIndex = 0;
            while (pointIndex < points.length) {
              let firstPoint = pointIndex;
              let endPoint = pointIndex;
              let point = points[endPoint];
              while (!point.lastPointOfContour) {
                point = points[++endPoint];
              }
              while (pointIndex <= endPoint && !deltaMap[pointIndex]) {
                pointIndex++;
              }
              if (pointIndex > endPoint) {
                continue;
              }
              let firstDelta = pointIndex;
              let curDelta = pointIndex;
              pointIndex++;
              while (pointIndex <= endPoint) {
                if (deltaMap[pointIndex]) {
                  this.deltaInterpolate(curDelta + 1, pointIndex - 1, curDelta, pointIndex, glyphPoints, points);
                  curDelta = pointIndex;
                }
                pointIndex++;
              }
              if (curDelta === firstDelta) {
                this.deltaShift(firstPoint, endPoint, curDelta, glyphPoints, points);
              } else {
                this.deltaInterpolate(curDelta + 1, endPoint, curDelta, firstDelta, glyphPoints, points);
                if (firstDelta > 0) {
                  this.deltaInterpolate(firstPoint, firstDelta - 1, curDelta, firstDelta, glyphPoints, points);
                }
              }
              pointIndex = endPoint + 1;
            }
          }
          /**
           * Interpolates delta values between two points.
           * @param {number} p1 - Start point index for interpolation.
           * @param {number} p2 - End point index for interpolation.
           * @param {number} ref1 - Reference point index for the start delta.
           * @param {number} ref2 - Reference point index for the end delta.
           * @param {Array<Object>} glyphPoints - Reference points from the glyph.
           * @param {Array<Object>} points - The points to be adjusted.
           */
          deltaInterpolate(p1, p2, ref1, ref2, glyphPoints, points) {
            if (p1 > p2) {
              return;
            }
            let iterable = ["x", "y"];
            for (let i = 0; i < iterable.length; i++) {
              let k = iterable[i];
              if (glyphPoints[ref1][k] > glyphPoints[ref2][k]) {
                var p = ref1;
                ref1 = ref2;
                ref2 = p;
              }
              let in1 = glyphPoints[ref1][k];
              let in2 = glyphPoints[ref2][k];
              let out1 = points[ref1][k];
              let out2 = points[ref2][k];
              if (in1 !== in2 || out1 === out2) {
                let scale = in1 === in2 ? 0 : (out2 - out1) / (in2 - in1);
                for (let p3 = p1; p3 <= p2; p3++) {
                  let out = glyphPoints[p3][k];
                  if (out <= in1) {
                    out += out1 - in1;
                  } else if (out >= in2) {
                    out += out2 - in2;
                  } else {
                    out = out1 + (out - in1) * scale;
                  }
                  points[p3][k] = out;
                }
              }
            }
          }
          /**
           * Applies a delta shift to a range of points based on a reference point.
           * @param {number} p1 - Start point index for shifting.
           * @param {number} p2 - End point index for shifting.
           * @param {number} ref - Reference point index.
           * @param {Array<Object>} glyphPoints - Reference points from the glyph.
           * @param {Array<Object>} points - The points to be shifted.
           */
          deltaShift(p1, p2, ref, glyphPoints, points) {
            let deltaX = points[ref].x - glyphPoints[ref].x;
            let deltaY = points[ref].y - glyphPoints[ref].y;
            if (deltaX === 0 && deltaY === 0) {
              return;
            }
            for (let p = p1; p <= p2; p++) {
              if (p !== ref) {
                points[p].x += deltaX;
                points[p].y += deltaY;
              }
            }
          }
          /**
           * Transforms glyph components based on variation data.
           * @param {Glyph} glyph - The composite glyph to transform.
           * @param {Array<Object>} transformedPoints - Points that are already transformed.
           * @param {Object} coords - Variation coordinates.
           * @param {Array<number>} tuplePoints - Points that are part of the tuple.
           * @param {Object} header - Header information from the variation data.
           * @param {number} factor - The scaling factor for the transformation.
           */
          transformComponents(glyph, transformedPoints, coords, tuplePoints, header, factor) {
            let pointsIndex = 0;
            for (let c = 0; c < glyph.components.length; c++) {
              const component = glyph.components[c];
              const componentGlyph = this.font.glyphs.get(component.glyphIndex);
              const componentTransform = copyComponent(component);
              const deltaIndex = tuplePoints.indexOf(c);
              if (deltaIndex > -1) {
                componentTransform.dx += Math.round(header.deltas[deltaIndex] * factor);
                componentTransform.dy += Math.round(header.deltasY[deltaIndex] * factor);
              }
              const transformedComponentPoints = transformPoints(this.getTransform(componentGlyph, coords).points, componentTransform);
              transformedPoints.splice(pointsIndex, transformedComponentPoints.length, ...transformedComponentPoints);
              pointsIndex += componentGlyph.points.length;
            }
          }
          applyTupleVariationStore(variationData, points, coords, flavor = "gvar", args = {}) {
            if (!coords) {
              coords = this.font.variation.get();
            }
            const normalizedCoords = this.getNormalizedCoords(coords);
            const { headers, sharedPoints } = variationData;
            const axisCount = this.fvar().axes.length;
            let transformedPoints;
            if (flavor === "gvar") {
              transformedPoints = points.map(copyPoint);
            } else if (flavor === "cvar") {
              transformedPoints = [...points];
            }
            for (let h = 0; h < headers.length; h++) {
              const header = headers[h];
              let factor = 1;
              for (let a = 0; a < axisCount; a++) {
                let tupleCoords = [0];
                switch (flavor) {
                  case "gvar":
                    tupleCoords = header.peakTuple ? header.peakTuple : this.gvar().sharedTuples[header.sharedTupleRecordsIndex];
                    break;
                  case "cvar":
                    tupleCoords = header.peakTuple;
                    break;
                }
                if (tupleCoords[a] === 0) {
                  continue;
                }
                if (normalizedCoords[a] === 0) {
                  factor = 0;
                  break;
                }
                if (!header.intermediateStartTuple) {
                  if (normalizedCoords[a] < Math.min(0, tupleCoords[a]) || normalizedCoords[a] > Math.max(0, tupleCoords[a])) {
                    factor = 0;
                    break;
                  }
                  factor = (factor * normalizedCoords[a] + Number.EPSILON) / (tupleCoords[a] + Number.EPSILON);
                } else {
                  if (normalizedCoords[a] < header.intermediateStartTuple[a] || normalizedCoords[a] > header.intermediateEndTuple[a]) {
                    factor = 0;
                    break;
                  } else if (normalizedCoords[a] < tupleCoords[a]) {
                    factor = factor * (normalizedCoords[a] - header.intermediateStartTuple[a] + Number.EPSILON) / (tupleCoords[a] - header.intermediateStartTuple[a] + Number.EPSILON);
                  } else {
                    factor = factor * (header.intermediateEndTuple[a] - normalizedCoords[a] + Number.EPSILON) / (header.intermediateEndTuple[a] - tupleCoords[a] + Number.EPSILON);
                  }
                }
              }
              if (factor === 0) {
                continue;
              }
              const tuplePoints = header.privatePoints.length ? header.privatePoints : sharedPoints;
              if (flavor === "gvar" && args.glyph && args.glyph.isComposite) {
                this.transformComponents(args.glyph, transformedPoints, coords, tuplePoints, header, factor);
              } else if (tuplePoints.length === 0) {
                for (let i = 0; i < transformedPoints.length; i++) {
                  const point = transformedPoints[i];
                  if (flavor === "gvar") {
                    transformedPoints[i] = {
                      x: Math.round(point.x + header.deltas[i] * factor),
                      y: Math.round(point.y + header.deltasY[i] * factor),
                      onCurve: point.onCurve,
                      lastPointOfContour: point.lastPointOfContour
                    };
                  } else if (flavor === "cvar") {
                    transformedPoints[i] = Math.round(point + header.deltas[i] * factor);
                  }
                }
              } else {
                let interpolatedPoints;
                if (flavor === "gvar") {
                  interpolatedPoints = transformedPoints.map(copyPoint);
                } else if (flavor === "cvar") {
                  interpolatedPoints = transformedPoints;
                }
                const deltaMap = Array(points.length).fill(false);
                for (let i = 0; i < tuplePoints.length; i++) {
                  let pointIndex = tuplePoints[i];
                  if (pointIndex < points.length) {
                    let point = interpolatedPoints[pointIndex];
                    if (flavor === "gvar") {
                      deltaMap[pointIndex] = true;
                      point.x += header.deltas[i] * factor;
                      point.y += header.deltasY[i] * factor;
                    } else if (flavor === "cvar") {
                      transformedPoints[pointIndex] = Math.round(point + header.deltas[i] * factor);
                    }
                  }
                }
                if (flavor === "gvar") {
                  this.interpolatePoints(interpolatedPoints, transformedPoints, deltaMap);
                  for (let i = 0; i < points.length; i++) {
                    let deltaX = interpolatedPoints[i].x - transformedPoints[i].x;
                    let deltaY = interpolatedPoints[i].y - transformedPoints[i].y;
                    transformedPoints[i].x = Math.round(transformedPoints[i].x + deltaX);
                    transformedPoints[i].y = Math.round(transformedPoints[i].y + deltaY);
                  }
                }
              }
            }
            return transformedPoints;
          }
          /**
           * Retrieves a transformed copy of a glyph based on the provided variation coordinates, or the glyph itself if no variation was applied
           * @param {opentype.Glyph|number} glyph - Glyph or index of glyph to transform.
           * @param {Object} coords - Variation coords object (will fall back to variation coords in the defaultRenderOptions)
           * @returns {opentype.Glyph} - The transformed glyph.
           */
          getTransform(glyph, coords) {
            if (Number.isInteger(glyph)) {
              glyph = this.font.glyphs.get(glyph);
            }
            const hasBlend = glyph.getBlendPath;
            const hasPoints = !!(glyph.points && glyph.points.length);
            let transformedGlyph = glyph;
            if (hasBlend || hasPoints) {
              if (!coords) {
                coords = this.font.variation.get();
              }
              if (hasPoints) {
                const variationData = this.gvar() && this.gvar().glyphVariations[glyph.index];
                if (variationData) {
                  const glyphPoints = glyph.points;
                  let transformedPoints = this.applyTupleVariationStore(variationData, glyphPoints, coords, "gvar", { glyph });
                  transformedGlyph = new glyph_default(Object.assign({}, glyph, { points: transformedPoints, path: getPath(transformedPoints) }));
                }
              } else if (hasBlend) {
                const blendPath = glyph.getBlendPath(coords);
                transformedGlyph = new glyph_default(Object.assign({}, glyph, { path: blendPath }));
              }
            }
            if (this.font.tables.hvar) {
              glyph._advanceWidth = typeof glyph._advanceWidth !== "undefined" ? glyph._advanceWidth : glyph.advanceWidth;
              glyph.advanceWidth = transformedGlyph.advanceWidth = Math.round(glyph._advanceWidth + this.getVariableAdjustment(transformedGlyph.index, "hvar", "advanceWidth", coords));
              glyph._leftSideBearing = typeof glyph._leftSideBearing !== "undefined" ? glyph._leftSideBearing : glyph.leftSideBearing;
              glyph.leftSideBearing = transformedGlyph.leftSideBearing = Math.round(glyph._leftSideBearing + this.getVariableAdjustment(transformedGlyph.index, "hvar", "lsb", coords));
            }
            return transformedGlyph;
          }
          getCvarTransform(coords) {
            const cvt = this.font.tables.cvt;
            const variationData = this.cvar();
            if (!cvt || !cvt.length || !variationData || !variationData.headers.length) return cvt;
            return this.applyTupleVariationStore(variationData, cvt, coords, "cvar");
          }
          /**
           * Calculates the variable adjustment for a glyph property from variation data.
           * @param {number} gid - Glyph ID.
           * @param {string} tableName - The name of the variation data table.
           * @param {string} parameter - The property to adjust.
           * @param {Object} coords - Variation coordinates.
           * @returns {number} - The calculated adjustment.
           */
          getVariableAdjustment(gid, tableName, parameter, coords) {
            coords = coords || this.font.variation.get();
            let outerIndex, innerIndex;
            const table = this.font.tables[tableName];
            if (!table) {
              throw Error(`trying to get variation adjustment from non-existent table "${table}"`);
            }
            if (!table.itemVariationStore) {
              throw Error(`trying to get variation adjustment from table "${table}" which does not have an itemVariationStore`);
            }
            const mapSize = table[parameter] && table[parameter].map.length;
            if (mapSize) {
              let i = gid;
              if (i >= mapSize) {
                i = mapSize - 1;
              }
              ({ outerIndex, innerIndex } = table[parameter].map[i]);
            } else {
              outerIndex = 0;
              innerIndex = gid;
            }
            return this.getDelta(table.itemVariationStore, outerIndex, innerIndex, coords);
          }
          /**
           * Retrieves the delta value from a variation store.
           * @param {Object} itemStore - The item variation store.
           * @param {number} outerIndex - The outer index in the variation subtables.
           * @param {number} innerIndex - The inner index in the delta sets.
           * @param {Object} coords - Variation coordinates.
           * @returns {number} - The delta value.
           */
          getDelta(itemStore, outerIndex, innerIndex, coords) {
            if (outerIndex >= itemStore.itemVariationSubtables.length) {
              return 0;
            }
            let varData = itemStore.itemVariationSubtables[outerIndex];
            if (innerIndex >= varData.deltaSets.length) {
              return 0;
            }
            let deltaSet = varData.deltaSets[innerIndex];
            let blendVector = this.getBlendVector(itemStore, outerIndex, coords);
            let netAdjustment = 0;
            for (let master = 0; master < varData.regionIndexes.length; master++) {
              netAdjustment += deltaSet[master] * blendVector[master];
            }
            return netAdjustment;
          }
          /**
           * Calculates the blend vector for a set of variation coordinates.
           * @param {Object} itemStore - The item variation store.
           * @param {number} itemIndex - Index of the current item in the variation subtables.
           * @param {Object} coords - Variation coordinates.
           * @returns {Array<number>} - The blend vector for the given coordinates.
           */
          getBlendVector(itemStore, itemIndex, coords) {
            if (!coords) {
              coords = this.font.variation.get();
            }
            let varData = itemStore.itemVariationSubtables[itemIndex];
            const normalizedCoords = this.getNormalizedCoords(coords);
            let blendVector = [];
            for (let master = 0; master < varData.regionIndexes.length; master++) {
              let scalar = 1;
              let regionIndex = varData.regionIndexes[master];
              let axes = itemStore.variationRegions[regionIndex].regionAxes;
              for (let j = 0; j < axes.length; j++) {
                let axis = axes[j];
                let axisScalar;
                if (axis.startCoord > axis.peakCoord || axis.peakCoord > axis.endCoord) {
                  axisScalar = 1;
                } else if (axis.startCoord < 0 && axis.endCoord > 0 && axis.peakCoord !== 0) {
                  axisScalar = 1;
                } else if (axis.peakCoord === 0) {
                  axisScalar = 1;
                } else if (normalizedCoords[j] < axis.startCoord || normalizedCoords[j] > axis.endCoord) {
                  axisScalar = 0;
                } else {
                  if (normalizedCoords[j] === axis.peakCoord) {
                    axisScalar = 1;
                  } else if (normalizedCoords[j] < axis.peakCoord) {
                    axisScalar = (normalizedCoords[j] - axis.startCoord + Number.EPSILON) / (axis.peakCoord - axis.startCoord + Number.EPSILON);
                  } else {
                    axisScalar = (axis.endCoord - normalizedCoords[j] + Number.EPSILON) / (axis.endCoord - axis.peakCoord + Number.EPSILON);
                  }
                }
                scalar *= axisScalar;
              }
              blendVector[master] = scalar;
            }
            return blendVector;
          }
          /**
           * Helper method that returns the font's avar table if present
           * @returns {Object|undefined}
           */
          avar() {
            return this.font.tables.avar;
          }
          /**
           * Helper method that returns the font's cvar table if present
           * @returns {Object|undefined}
           */
          cvar() {
            return this.font.tables.cvar;
          }
          /**
           * Helper method that returns the font's fvar table if present
           * @returns {Object|undefined}
           */
          fvar() {
            return this.font.tables.fvar;
          }
          /**
           * Helper method that returns the font's gvar table if present
           * @returns {Object|undefined}
           */
          gvar() {
            return this.font.tables.gvar;
          }
          /**
           * Helper method that returns the font's hvar table if present
           * @returns {Object|undefined}
           */
          hvar() {
            return this.font.tables.hvar;
          }
        };
        var VariationManager = class {
          constructor(font) {
            this.font = font;
            this.process = new VariationProcessor(this.font);
            this.activateDefaultVariation();
            this.getTransform = this.process.getTransform.bind(this.process);
          }
          /**
           * Tries to determine the default instance and sets its variation data as the font.defaultRenderOptions.
           * If not defaultInstance can be determined, the default coordinates of all axes are used.
           */
          activateDefaultVariation() {
            const defaultInstance = this.getDefaultInstanceIndex();
            if (defaultInstance > -1) {
              this.set(defaultInstance);
            } else {
              this.set(this.getDefaultCoordinates());
            }
          }
          /**
           * Retrieves the default coordinates for the font's variation axes.
           * @returns {Object} An object mapping axis tags to their default values.
           */
          getDefaultCoordinates() {
            return this.fvar().axes.reduce((acc, axis) => {
              acc[axis.tag] = axis.defaultValue;
              return acc;
            }, {});
          }
          /**
           * Gets the index of the default variation instance or -1 if not able to determine
           * @returns {integer} default index or -1
           */
          getDefaultInstanceIndex() {
            const defaultCoordinates = this.getDefaultCoordinates();
            let defaultInstanceIndex = this.getInstanceIndex(defaultCoordinates);
            if (defaultInstanceIndex < 0) {
              defaultInstanceIndex = this.fvar().instances.findIndex((instance) => instance.name && instance.name.en === "Regular");
            }
            return defaultInstanceIndex;
          }
          /**
           * Retrieves the index of the variation instance matching the coordinates object or -1 if not able to determine
           * @param {integer|Object} coordinates An object where keys are axis tags and values are the corresponding variation values.
           * @returns {integer} The index of the matching instance or -1 if no match is found.
           */
          getInstanceIndex(coordinates) {
            return this.fvar().instances.findIndex(
              (instance) => Object.keys(coordinates).every(
                (axis) => instance.coordinates[axis] === coordinates[axis]
              )
            );
          }
          /**
           * Retrieves a variation instance by its zero-based index
           * @param {integer} index - zero-based index of the variation instance
           * @returns {Object} - variation instance or null if the index is invalid.
           */
          getInstance(index) {
            return this.fvar().instances && this.fvar().instances[index];
          }
          /**
           * Set the variation coordinates to use by default for rendering in the font.defaultRenderOptions
           * @param {integer|Object} instanceIdOrObject Either the zero-based index of a variation instance or an object with axis tags as keys and variation values as values
           */
          set(instanceIdOrObject) {
            let variationData;
            if (Number.isInteger(instanceIdOrObject)) {
              const instance = this.getInstance(instanceIdOrObject);
              if (!instance) {
                throw Error(`Invalid instance index ${instanceIdOrObject}`);
              }
              variationData = { ...instance.coordinates };
            } else {
              variationData = instanceIdOrObject;
              this.process.normalizeCoordTags(variationData);
            }
            variationData = Object.assign(
              {},
              this.font.defaultRenderOptions.variation,
              variationData
            );
            this.font.defaultRenderOptions = Object.assign(
              {},
              this.font.defaultRenderOptions,
              { variation: variationData }
            );
          }
          /**
           * Returns the variation coordinates currently set in the font.defaultRenderOptions
           * @returns {Object}
           */
          get() {
            return Object.assign({}, this.font.defaultRenderOptions.variation);
          }
          /**
           * Helper method that returns the font's avar table if present
           * @returns {Object|undefined}
           */
          avar() {
            return this.font.tables.avar;
          }
          /**
           * Helper method that returns the font's cvar table if present
           * @returns {Object|undefined}
           */
          cvar() {
            return this.font.tables.cvar;
          }
          /**
           * Helper method that returns the font's fvar table if present
           * @returns {Object|undefined}
           */
          fvar() {
            return this.font.tables.fvar;
          }
          /**
           * Helper method that returns the font's gvar table if present
           * @returns {Object|undefined}
           */
          gvar() {
            return this.font.tables.gvar;
          }
          /**
           * Helper method that returns the font's hvar table if present
           * @returns {Object|undefined}
           */
          hvar() {
            return this.font.tables.hvar;
          }
        };
        var MAX_INSTRUCTIONS = 1e6;
        var MAX_CALL_DEPTH2 = 64;
        var MAX_LOOP_COUNT = 1e4;
        var instructionTable;
        var exec;
        var execGlyph;
        var execComponent;
        function Hinting(font) {
          this.font = font;
          this.getCommands = function(hPoints) {
            return glyf_default.getPath(hPoints).commands;
          };
          this._fpgmState = this._prepState = void 0;
          this._errorState = 0;
        }
        function roundOff(v) {
          return v;
        }
        function roundToGrid(v) {
          return Math.sign(v) * Math.round(Math.abs(v));
        }
        function roundToDoubleGrid(v) {
          return Math.sign(v) * Math.round(Math.abs(v * 2)) / 2;
        }
        function roundToHalfGrid(v) {
          return Math.sign(v) * (Math.round(Math.abs(v) + 0.5) - 0.5);
        }
        function roundUpToGrid(v) {
          return Math.sign(v) * Math.ceil(Math.abs(v));
        }
        function roundDownToGrid(v) {
          return Math.sign(v) * Math.floor(Math.abs(v));
        }
        var roundSuper = function(v) {
          const period = this.srPeriod;
          let phase = this.srPhase;
          const threshold = this.srThreshold;
          let sign = 1;
          if (v < 0) {
            v = -v;
            sign = -1;
          }
          v += threshold - phase;
          v = Math.trunc(v / period) * period;
          v += phase;
          if (v < 0) return phase * sign;
          return v * sign;
        };
        var xUnitVector = {
          x: 1,
          y: 0,
          axis: "x",
          // Gets the projected distance between two points.
          // o1/o2 ... if true, respective original position is used.
          distance: function(p1, p2, o1, o2) {
            return (o1 ? p1.xo : p1.x) - (o2 ? p2.xo : p2.x);
          },
          // Moves point p so the moved position has the same relative
          // position to the moved positions of rp1 and rp2 than the
          // original positions had.
          //
          // See APPENDIX on INTERPOLATE at the bottom of this file.
          interpolate: function(p, rp1, rp2, pv) {
            let do1;
            let do2;
            let doa1;
            let doa2;
            let dm1;
            let dm2;
            let dt;
            if (!pv || pv === this) {
              do1 = p.xo - rp1.xo;
              do2 = p.xo - rp2.xo;
              dm1 = rp1.x - rp1.xo;
              dm2 = rp2.x - rp2.xo;
              doa1 = Math.abs(do1);
              doa2 = Math.abs(do2);
              dt = doa1 + doa2;
              if (dt === 0) {
                p.x = p.xo + (dm1 + dm2) / 2;
                return;
              }
              p.x = p.xo + (dm1 * doa2 + dm2 * doa1) / dt;
              return;
            }
            do1 = pv.distance(p, rp1, true, true);
            do2 = pv.distance(p, rp2, true, true);
            dm1 = pv.distance(rp1, rp1, false, true);
            dm2 = pv.distance(rp2, rp2, false, true);
            doa1 = Math.abs(do1);
            doa2 = Math.abs(do2);
            dt = doa1 + doa2;
            if (dt === 0) {
              xUnitVector.setRelative(p, p, (dm1 + dm2) / 2, pv, true);
              return;
            }
            xUnitVector.setRelative(p, p, (dm1 * doa2 + dm2 * doa1) / dt, pv, true);
          },
          // Slope of line normal to this
          normalSlope: Number.NEGATIVE_INFINITY,
          // Sets the point 'p' relative to point 'rp'
          // by the distance 'd'.
          //
          // See APPENDIX on SETRELATIVE at the bottom of this file.
          //
          // p   ... point to set
          // rp  ... reference point
          // d   ... distance on projection vector
          // pv  ... projection vector (undefined = this)
          // org ... if true, uses the original position of rp as reference.
          setRelative: function(p, rp, d, pv, org) {
            if (!pv || pv === this) {
              p.x = (org ? rp.xo : rp.x) + d;
              return;
            }
            const rpx = org ? rp.xo : rp.x;
            const rpy = org ? rp.yo : rp.y;
            const rpdx = rpx + d * pv.x;
            const rpdy = rpy + d * pv.y;
            p.x = rpdx + (p.y - rpdy) / pv.normalSlope;
          },
          // Slope of vector line.
          slope: 0,
          // Touches the point p.
          touch: function(p) {
            p.xTouched = true;
          },
          // Tests if a point p is touched.
          touched: function(p) {
            return p.xTouched;
          },
          // Untouches the point p.
          untouch: function(p) {
            p.xTouched = false;
          }
        };
        var yUnitVector = {
          x: 0,
          y: 1,
          axis: "y",
          // Gets the projected distance between two points.
          // o1/o2 ... if true, respective original position is used.
          distance: function(p1, p2, o1, o2) {
            return (o1 ? p1.yo : p1.y) - (o2 ? p2.yo : p2.y);
          },
          // Moves point p so the moved position has the same relative
          // position to the moved positions of rp1 and rp2 than the
          // original positions had.
          //
          // See APPENDIX on INTERPOLATE at the bottom of this file.
          interpolate: function(p, rp1, rp2, pv) {
            let do1;
            let do2;
            let doa1;
            let doa2;
            let dm1;
            let dm2;
            let dt;
            if (!pv || pv === this) {
              do1 = p.yo - rp1.yo;
              do2 = p.yo - rp2.yo;
              dm1 = rp1.y - rp1.yo;
              dm2 = rp2.y - rp2.yo;
              doa1 = Math.abs(do1);
              doa2 = Math.abs(do2);
              dt = doa1 + doa2;
              if (dt === 0) {
                p.y = p.yo + (dm1 + dm2) / 2;
                return;
              }
              p.y = p.yo + (dm1 * doa2 + dm2 * doa1) / dt;
              return;
            }
            do1 = pv.distance(p, rp1, true, true);
            do2 = pv.distance(p, rp2, true, true);
            dm1 = pv.distance(rp1, rp1, false, true);
            dm2 = pv.distance(rp2, rp2, false, true);
            doa1 = Math.abs(do1);
            doa2 = Math.abs(do2);
            dt = doa1 + doa2;
            if (dt === 0) {
              yUnitVector.setRelative(p, p, (dm1 + dm2) / 2, pv, true);
              return;
            }
            yUnitVector.setRelative(p, p, (dm1 * doa2 + dm2 * doa1) / dt, pv, true);
          },
          // Slope of line normal to this.
          normalSlope: 0,
          // Sets the point 'p' relative to point 'rp'
          // by the distance 'd'
          //
          // See APPENDIX on SETRELATIVE at the bottom of this file.
          //
          // p   ... point to set
          // rp  ... reference point
          // d   ... distance on projection vector
          // pv  ... projection vector (undefined = this)
          // org ... if true, uses the original position of rp as reference.
          setRelative: function(p, rp, d, pv, org) {
            if (!pv || pv === this) {
              p.y = (org ? rp.yo : rp.y) + d;
              return;
            }
            const rpx = org ? rp.xo : rp.x;
            const rpy = org ? rp.yo : rp.y;
            const rpdx = rpx + d * pv.x;
            const rpdy = rpy + d * pv.y;
            p.y = rpdy + pv.normalSlope * (p.x - rpdx);
          },
          // Slope of vector line.
          slope: Number.POSITIVE_INFINITY,
          // Touches the point p.
          touch: function(p) {
            p.yTouched = true;
          },
          // Tests if a point p is touched.
          touched: function(p) {
            return p.yTouched;
          },
          // Untouches the point p.
          untouch: function(p) {
            p.yTouched = false;
          }
        };
        Object.freeze(xUnitVector);
        Object.freeze(yUnitVector);
        function UnitVector(x, y) {
          this.x = x;
          this.y = y;
          this.axis = void 0;
          this.slope = y / x;
          this.normalSlope = -x / y;
          Object.freeze(this);
        }
        UnitVector.prototype.distance = function(p1, p2, o1, o2) {
          return this.x * xUnitVector.distance(p1, p2, o1, o2) + this.y * yUnitVector.distance(p1, p2, o1, o2);
        };
        UnitVector.prototype.interpolate = function(p, rp1, rp2, pv) {
          let dm1;
          let dm2;
          let do1;
          let do2;
          let doa1;
          let doa2;
          let dt;
          do1 = pv.distance(p, rp1, true, true);
          do2 = pv.distance(p, rp2, true, true);
          dm1 = pv.distance(rp1, rp1, false, true);
          dm2 = pv.distance(rp2, rp2, false, true);
          doa1 = Math.abs(do1);
          doa2 = Math.abs(do2);
          dt = doa1 + doa2;
          if (dt === 0) {
            this.setRelative(p, p, (dm1 + dm2) / 2, pv, true);
            return;
          }
          this.setRelative(p, p, (dm1 * doa2 + dm2 * doa1) / dt, pv, true);
        };
        UnitVector.prototype.setRelative = function(p, rp, d, pv, org) {
          pv = pv || this;
          const rpx = org ? rp.xo : rp.x;
          const rpy = org ? rp.yo : rp.y;
          const rpdx = rpx + d * pv.x;
          const rpdy = rpy + d * pv.y;
          const pvns = pv.normalSlope;
          const fvs = this.slope;
          const px = p.x;
          const py = p.y;
          p.x = (fvs * px - pvns * rpdx + rpdy - py) / (fvs - pvns);
          p.y = fvs * (p.x - px) + py;
        };
        UnitVector.prototype.touch = function(p) {
          p.xTouched = true;
          p.yTouched = true;
        };
        function getUnitVector(x, y) {
          const d = Math.sqrt(x * x + y * y);
          x /= d;
          y /= d;
          if (x === 1 && y === 0) return xUnitVector;
          else if (x === 0 && y === 1) return yUnitVector;
          else return new UnitVector(x, y);
        }
        function HPoint(x, y, lastPointOfContour, onCurve) {
          this.x = this.xo = Math.round(x * 64) / 64;
          this.y = this.yo = Math.round(y * 64) / 64;
          this.lastPointOfContour = lastPointOfContour;
          this.onCurve = onCurve;
          this.prevPointOnContour = void 0;
          this.nextPointOnContour = void 0;
          this.xTouched = false;
          this.yTouched = false;
          Object.preventExtensions(this);
        }
        HPoint.prototype.nextTouched = function(v) {
          let p = this.nextPointOnContour;
          while (!v.touched(p) && p !== this) p = p.nextPointOnContour;
          return p;
        };
        HPoint.prototype.prevTouched = function(v) {
          let p = this.prevPointOnContour;
          while (!v.touched(p) && p !== this) p = p.prevPointOnContour;
          return p;
        };
        var HPZero = Object.freeze(new HPoint(0, 0));
        var defaultState = {
          cvCutIn: 17 / 16,
          // control value cut in
          deltaBase: 9,
          deltaShift: 0.125,
          loop: 1,
          // loops some instructions
          minDis: 1,
          // minimum distance
          autoFlip: true
        };
        function State2(env, prog) {
          this.env = env;
          this.stack = [];
          this.prog = prog;
          switch (env) {
            case "glyf":
              this.zp0 = this.zp1 = this.zp2 = 1;
              this.rp0 = this.rp1 = this.rp2 = 0;
            /* fall through */
            case "prep":
              this.fv = this.pv = this.dpv = xUnitVector;
              this.round = roundToGrid;
          }
        }
        Hinting.prototype.exec = function(glyph, ppem) {
          if (typeof ppem !== "number") {
            throw new Error("Point size is not a number!");
          }
          if (this._errorState > 2) return;
          const font = this.font;
          let prepState = this._prepState;
          if (!prepState || prepState.ppem !== ppem) {
            let fpgmState = this._fpgmState;
            if (!fpgmState) {
              State2.prototype = defaultState;
              fpgmState = this._fpgmState = new State2("fpgm", font.tables.fpgm);
              fpgmState.funcs = [];
              fpgmState.font = font;
              fpgmState.instructionCount = 0;
              fpgmState.callDepth = 0;
              if (false) {
                console.log("---EXEC FPGM---");
                fpgmState.step = -1;
              }
              try {
                exec(fpgmState);
              } catch (e) {
                console.log("Hinting error in FPGM:" + e);
                this._errorState = 3;
                return;
              }
            }
            State2.prototype = fpgmState;
            prepState = this._prepState = new State2("prep", font.tables.prep);
            prepState.ppem = ppem;
            prepState.instructionCount = 0;
            prepState.callDepth = 0;
            const oCvt = font.variation && font.variation.process.getCvarTransform() || font.tables.cvt;
            if (oCvt) {
              const cvt = prepState.cvt = new Array(oCvt.length);
              const scale = ppem / font.unitsPerEm;
              for (let c = 0; c < oCvt.length; c++) {
                cvt[c] = oCvt[c] * scale;
              }
            } else {
              prepState.cvt = [];
            }
            if (false) {
              console.log("---EXEC PREP---");
              prepState.step = -1;
            }
            try {
              exec(prepState);
            } catch (e) {
              if (this._errorState < 2) {
                console.log("Hinting error in PREP:" + e);
              }
              this._errorState = 2;
            }
          }
          if (this._errorState > 1) return;
          try {
            return execGlyph(glyph, prepState);
          } catch (e) {
            if (this._errorState < 1) {
              console.log("Hinting error:" + e);
              console.log("Note: further hinting errors are silenced");
            }
            this._errorState = 1;
            return void 0;
          }
        };
        execGlyph = function(glyph, prepState) {
          const xScale = prepState.ppem / prepState.font.unitsPerEm;
          const yScale = xScale;
          let components = glyph.components;
          let contours;
          let gZone;
          let state;
          State2.prototype = prepState;
          if (!components) {
            state = new State2("glyf", glyph.instructions);
            state.instructionCount = 0;
            state.callDepth = 0;
            if (false) {
              console.log("---EXEC GLYPH---");
              state.step = -1;
            }
            execComponent(glyph, state, xScale, yScale);
            gZone = state.gZone;
          } else {
            const font = prepState.font;
            gZone = [];
            contours = [];
            for (let i = 0; i < components.length; i++) {
              const c = components[i];
              const cg = font.glyphs.get(c.glyphIndex);
              state = new State2("glyf", cg.instructions);
              state.instructionCount = 0;
              state.callDepth = 0;
              if (false) {
                console.log("---EXEC COMP " + i + "---");
                state.step = -1;
              }
              execComponent(cg, state, xScale, yScale);
              const dx = Math.round(c.dx * xScale);
              const dy = Math.round(c.dy * yScale);
              const gz = state.gZone;
              const cc = state.contours;
              for (let pi = 0; pi < gz.length; pi++) {
                const p = gz[pi];
                p.xTouched = p.yTouched = false;
                p.xo = p.x = p.x + dx;
                p.yo = p.y = p.y + dy;
              }
              const gLen = gZone.length;
              gZone.push.apply(gZone, gz);
              for (let j = 0; j < cc.length; j++) {
                contours.push(cc[j] + gLen);
              }
            }
            if (glyph.instructions && !state.inhibitGridFit) {
              state = new State2("glyf", glyph.instructions);
              state.gZone = state.z0 = state.z1 = state.z2 = gZone;
              state.contours = contours;
              gZone.push(
                new HPoint(0, 0),
                new HPoint(Math.round(glyph.advanceWidth * xScale), 0)
              );
              if (false) {
                console.log("---EXEC COMPOSITE---");
                state.step = -1;
              }
              exec(state);
              gZone.length -= 2;
            }
          }
          return gZone;
        };
        execComponent = function(glyph, state, xScale, yScale) {
          const points = glyph.points || [];
          const pLen = points.length;
          const gZone = state.gZone = state.z0 = state.z1 = state.z2 = [];
          const contours = state.contours = [];
          let cp;
          for (let i = 0; i < pLen; i++) {
            cp = points[i];
            gZone[i] = new HPoint(
              cp.x * xScale,
              cp.y * yScale,
              cp.lastPointOfContour,
              cp.onCurve
            );
          }
          let sp;
          let np;
          for (let i = 0; i < pLen; i++) {
            cp = gZone[i];
            if (!sp) {
              sp = cp;
              contours.push(i);
            }
            if (cp.lastPointOfContour) {
              cp.nextPointOnContour = sp;
              sp.prevPointOnContour = cp;
              sp = void 0;
            } else {
              np = gZone[i + 1];
              cp.nextPointOnContour = np;
              np.prevPointOnContour = cp;
            }
          }
          if (state.inhibitGridFit) return;
          if (false) {
            console.log("PROCESSING GLYPH", state.stack);
            for (let i = 0; i < pLen; i++) {
              console.log(i, gZone[i].x, gZone[i].y);
            }
          }
          gZone.push(
            new HPoint(0, 0),
            new HPoint(Math.round(glyph.advanceWidth * xScale), 0)
          );
          exec(state);
          gZone.length -= 2;
          if (false) {
            console.log("FINISHED GLYPH", state.stack);
            for (let i = 0; i < pLen; i++) {
              console.log(i, gZone[i].x, gZone[i].y);
            }
          }
        };
        exec = function(state) {
          let prog = state.prog;
          if (!prog) return;
          const pLen = prog.length;
          let ins;
          for (state.ip = 0; state.ip < pLen; state.ip++) {
            if (++state.instructionCount > MAX_INSTRUCTIONS) {
              throw new Error(
                "Hinting instructions exceeded maximum of " + MAX_INSTRUCTIONS
              );
            }
            if (false) state.step++;
            ins = instructionTable[prog[state.ip]];
            if (!ins) {
              throw new Error(
                "unknown instruction: 0x" + Number(prog[state.ip]).toString(16)
              );
            }
            ins(state);
          }
        };
        function initTZone(state) {
          const tZone = state.tZone = new Array(state.gZone.length);
          for (let i = 0; i < tZone.length; i++) {
            tZone[i] = new HPoint(0, 0);
          }
        }
        function skip(state, handleElse) {
          const prog = state.prog;
          let ip = state.ip;
          let nesting = 1;
          let ins;
          do {
            ins = prog[++ip];
            if (ins === 88)
              nesting++;
            else if (ins === 89)
              nesting--;
            else if (ins === 64)
              ip += prog[ip + 1] + 1;
            else if (ins === 65)
              ip += 2 * prog[ip + 1] + 1;
            else if (ins >= 176 && ins <= 183)
              ip += ins - 176 + 1;
            else if (ins >= 184 && ins <= 191)
              ip += (ins - 184 + 1) * 2;
            else if (handleElse && nesting === 1 && ins === 27)
              break;
          } while (nesting > 0);
          state.ip = ip;
        }
        function SVTCA(v, state) {
          if (false) console.log(state.step, "SVTCA[" + v.axis + "]");
          state.fv = state.pv = state.dpv = v;
        }
        function SPVTCA(v, state) {
          if (false) console.log(state.step, "SPVTCA[" + v.axis + "]");
          state.pv = state.dpv = v;
        }
        function SFVTCA(v, state) {
          if (false) console.log(state.step, "SFVTCA[" + v.axis + "]");
          state.fv = v;
        }
        function SPVTL(a, state) {
          const stack = state.stack;
          const p2i = stack.pop();
          const p1i = stack.pop();
          const p2 = state.z2[p2i];
          const p1 = state.z1[p1i];
          if (false) console.log("SPVTL[" + a + "]", p2i, p1i);
          let dx;
          let dy;
          if (!a) {
            dx = p1.x - p2.x;
            dy = p1.y - p2.y;
          } else {
            dx = p2.y - p1.y;
            dy = p1.x - p2.x;
          }
          state.pv = state.dpv = getUnitVector(dx, dy);
        }
        function SFVTL(a, state) {
          const stack = state.stack;
          const p2i = stack.pop();
          const p1i = stack.pop();
          const p2 = state.z2[p2i];
          const p1 = state.z1[p1i];
          if (false) console.log("SFVTL[" + a + "]", p2i, p1i);
          let dx;
          let dy;
          if (!a) {
            dx = p1.x - p2.x;
            dy = p1.y - p2.y;
          } else {
            dx = p2.y - p1.y;
            dy = p1.x - p2.x;
          }
          state.fv = getUnitVector(dx, dy);
        }
        function SPVFS(state) {
          const stack = state.stack;
          const y = stack.pop();
          const x = stack.pop();
          if (false) console.log(state.step, "SPVFS[]", y, x);
          state.pv = state.dpv = getUnitVector(x, y);
        }
        function SFVFS(state) {
          const stack = state.stack;
          const y = stack.pop();
          const x = stack.pop();
          if (false) console.log(state.step, "SPVFS[]", y, x);
          state.fv = getUnitVector(x, y);
        }
        function GPV(state) {
          const stack = state.stack;
          const pv = state.pv;
          if (false) console.log(state.step, "GPV[]");
          stack.push(pv.x * 16384);
          stack.push(pv.y * 16384);
        }
        function GFV(state) {
          const stack = state.stack;
          const fv = state.fv;
          if (false) console.log(state.step, "GFV[]");
          stack.push(fv.x * 16384);
          stack.push(fv.y * 16384);
        }
        function SFVTPV(state) {
          state.fv = state.pv;
          if (false) console.log(state.step, "SFVTPV[]");
        }
        function ISECT(state) {
          const stack = state.stack;
          const pa0i = stack.pop();
          const pa1i = stack.pop();
          const pb0i = stack.pop();
          const pb1i = stack.pop();
          const pi = stack.pop();
          const z0 = state.z0;
          const z1 = state.z1;
          const pa0 = z0[pa0i];
          const pa1 = z0[pa1i];
          const pb0 = z1[pb0i];
          const pb1 = z1[pb1i];
          const p = state.z2[pi];
          if (false) console.log("ISECT[], ", pa0i, pa1i, pb0i, pb1i, pi);
          const x1 = pa0.x;
          const y1 = pa0.y;
          const x2 = pa1.x;
          const y2 = pa1.y;
          const x3 = pb0.x;
          const y3 = pb0.y;
          const x4 = pb1.x;
          const y4 = pb1.y;
          const div = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
          const f1 = x1 * y2 - y1 * x2;
          const f2 = x3 * y4 - y3 * x4;
          p.x = (f1 * (x3 - x4) - f2 * (x1 - x2)) / div;
          p.y = (f1 * (y3 - y4) - f2 * (y1 - y2)) / div;
        }
        function SRP0(state) {
          state.rp0 = state.stack.pop();
          if (false) console.log(state.step, "SRP0[]", state.rp0);
        }
        function SRP1(state) {
          state.rp1 = state.stack.pop();
          if (false) console.log(state.step, "SRP1[]", state.rp1);
        }
        function SRP2(state) {
          state.rp2 = state.stack.pop();
          if (false) console.log(state.step, "SRP2[]", state.rp2);
        }
        function SZP0(state) {
          const n = state.stack.pop();
          if (false) console.log(state.step, "SZP0[]", n);
          state.zp0 = n;
          switch (n) {
            case 0:
              if (!state.tZone) initTZone(state);
              state.z0 = state.tZone;
              break;
            case 1:
              state.z0 = state.gZone;
              break;
            default:
              throw new Error("Invalid zone pointer");
          }
        }
        function SZP1(state) {
          const n = state.stack.pop();
          if (false) console.log(state.step, "SZP1[]", n);
          state.zp1 = n;
          switch (n) {
            case 0:
              if (!state.tZone) initTZone(state);
              state.z1 = state.tZone;
              break;
            case 1:
              state.z1 = state.gZone;
              break;
            default:
              throw new Error("Invalid zone pointer");
          }
        }
        function SZP2(state) {
          const n = state.stack.pop();
          if (false) console.log(state.step, "SZP2[]", n);
          state.zp2 = n;
          switch (n) {
            case 0:
              if (!state.tZone) initTZone(state);
              state.z2 = state.tZone;
              break;
            case 1:
              state.z2 = state.gZone;
              break;
            default:
              throw new Error("Invalid zone pointer");
          }
        }
        function SZPS(state) {
          const n = state.stack.pop();
          if (false) console.log(state.step, "SZPS[]", n);
          state.zp0 = state.zp1 = state.zp2 = n;
          switch (n) {
            case 0:
              if (!state.tZone) initTZone(state);
              state.z0 = state.z1 = state.z2 = state.tZone;
              break;
            case 1:
              state.z0 = state.z1 = state.z2 = state.gZone;
              break;
            default:
              throw new Error("Invalid zone pointer");
          }
        }
        function SLOOP(state) {
          state.loop = state.stack.pop();
          if (state.loop > MAX_LOOP_COUNT) {
            state.loop = MAX_LOOP_COUNT;
          }
          if (false) console.log(state.step, "SLOOP[]", state.loop);
        }
        function RTG(state) {
          if (false) console.log(state.step, "RTG[]");
          state.round = roundToGrid;
        }
        function RTHG(state) {
          if (false) console.log(state.step, "RTHG[]");
          state.round = roundToHalfGrid;
        }
        function SMD(state) {
          const d = state.stack.pop();
          if (false) console.log(state.step, "SMD[]", d);
          state.minDis = d / 64;
        }
        function ELSE(state) {
          if (false) console.log(state.step, "ELSE[]");
          skip(state, false);
        }
        function JMPR(state) {
          const o = state.stack.pop();
          if (false) console.log(state.step, "JMPR[]", o);
          state.ip += o - 1;
        }
        function SCVTCI(state) {
          const n = state.stack.pop();
          if (false) console.log(state.step, "SCVTCI[]", n);
          state.cvCutIn = n / 64;
        }
        function DUP(state) {
          const stack = state.stack;
          if (false) console.log(state.step, "DUP[]");
          stack.push(stack[stack.length - 1]);
        }
        function POP(state) {
          if (false) console.log(state.step, "POP[]");
          state.stack.pop();
        }
        function CLEAR(state) {
          if (false) console.log(state.step, "CLEAR[]");
          state.stack.length = 0;
        }
        function SWAP(state) {
          const stack = state.stack;
          const a = stack.pop();
          const b = stack.pop();
          if (false) console.log(state.step, "SWAP[]");
          stack.push(a);
          stack.push(b);
        }
        function DEPTH(state) {
          const stack = state.stack;
          if (false) console.log(state.step, "DEPTH[]");
          stack.push(stack.length);
        }
        function LOOPCALL(state) {
          const stack = state.stack;
          const fn = stack.pop();
          let c = stack.pop();
          if (c > MAX_LOOP_COUNT) c = MAX_LOOP_COUNT;
          if (false) console.log(state.step, "LOOPCALL[]", fn, c);
          if (++state.callDepth > MAX_CALL_DEPTH2) {
            throw new Error("Hinting call depth exceeded maximum of " + MAX_CALL_DEPTH2);
          }
          const cip = state.ip;
          const cprog = state.prog;
          state.prog = state.funcs[fn];
          for (let i = 0; i < c; i++) {
            exec(state);
            if (false) console.log(
              ++state.step,
              i + 1 < c ? "next loopcall" : "done loopcall",
              i
            );
          }
          state.ip = cip;
          state.prog = cprog;
          state.callDepth--;
        }
        function CALL(state) {
          const fn = state.stack.pop();
          if (false) console.log(state.step, "CALL[]", fn);
          if (++state.callDepth > MAX_CALL_DEPTH2) {
            throw new Error("Hinting call depth exceeded maximum of " + MAX_CALL_DEPTH2);
          }
          const cip = state.ip;
          const cprog = state.prog;
          state.prog = state.funcs[fn];
          exec(state);
          state.ip = cip;
          state.prog = cprog;
          state.callDepth--;
          if (false) console.log(++state.step, "returning from", fn);
        }
        function CINDEX(state) {
          const stack = state.stack;
          const k = stack.pop();
          if (false) console.log(state.step, "CINDEX[]", k);
          stack.push(stack[stack.length - k]);
        }
        function MINDEX(state) {
          const stack = state.stack;
          const k = stack.pop();
          if (false) console.log(state.step, "MINDEX[]", k);
          stack.push(stack.splice(stack.length - k, 1)[0]);
        }
        function FDEF(state) {
          if (state.env !== "fpgm") throw new Error("FDEF not allowed here");
          const stack = state.stack;
          const prog = state.prog;
          let ip = state.ip;
          const fn = stack.pop();
          const ipBegin = ip;
          if (false) console.log(state.step, "FDEF[]", fn);
          while (prog[++ip] !== 45) ;
          state.ip = ip;
          state.funcs[fn] = prog.slice(ipBegin + 1, ip);
        }
        function MDAP(round, state) {
          const pi = state.stack.pop();
          const p = state.z0[pi];
          const fv = state.fv;
          const pv = state.pv;
          if (false) console.log(state.step, "MDAP[" + round + "]", pi);
          let d = pv.distance(p, HPZero);
          if (round) d = state.round(d);
          fv.setRelative(p, HPZero, d, pv);
          fv.touch(p);
          state.rp0 = state.rp1 = pi;
        }
        function IUP(v, state) {
          const z2 = state.z2;
          const pLen = z2.length - 2;
          let cp;
          let pp;
          let np;
          if (false) console.log(state.step, "IUP[" + v.axis + "]");
          for (let i = 0; i < pLen; i++) {
            cp = z2[i];
            if (v.touched(cp)) continue;
            pp = cp.prevTouched(v);
            if (pp === cp) continue;
            np = cp.nextTouched(v);
            if (pp === np) {
              v.setRelative(cp, cp, v.distance(pp, pp, false, true), v, true);
            }
            v.interpolate(cp, pp, np, v);
          }
        }
        function SHP(a, state) {
          const stack = state.stack;
          const rpi = a ? state.rp1 : state.rp2;
          const rp = (a ? state.z0 : state.z1)[rpi];
          const fv = state.fv;
          const pv = state.pv;
          let loop = state.loop;
          const z2 = state.z2;
          while (loop--) {
            const pi = stack.pop();
            const p = z2[pi];
            const d = pv.distance(rp, rp, false, true);
            fv.setRelative(p, p, d, pv);
            fv.touch(p);
            if (false) {
              console.log(
                state.step,
                (state.loop > 1 ? "loop " + (state.loop - loop) + ": " : "") + "SHP[" + (a ? "rp1" : "rp2") + "]",
                pi
              );
            }
          }
          state.loop = 1;
        }
        function SHC(a, state) {
          const stack = state.stack;
          const rpi = a ? state.rp1 : state.rp2;
          const rp = (a ? state.z0 : state.z1)[rpi];
          const fv = state.fv;
          const pv = state.pv;
          const ci = stack.pop();
          const sp = state.z2[state.contours[ci]];
          let p = sp;
          if (false) console.log(state.step, "SHC[" + a + "]", ci);
          const d = pv.distance(rp, rp, false, true);
          do {
            if (p !== rp) fv.setRelative(p, p, d, pv);
            p = p.nextPointOnContour;
          } while (p !== sp);
        }
        function SHZ(a, state) {
          const stack = state.stack;
          const rpi = a ? state.rp1 : state.rp2;
          const rp = (a ? state.z0 : state.z1)[rpi];
          const fv = state.fv;
          const pv = state.pv;
          const e = stack.pop();
          if (false) console.log(state.step, "SHZ[" + a + "]", e);
          let z;
          switch (e) {
            case 0:
              z = state.tZone;
              break;
            case 1:
              z = state.gZone;
              break;
            default:
              throw new Error("Invalid zone");
          }
          let p;
          const d = pv.distance(rp, rp, false, true);
          const pLen = z.length - 2;
          for (let i = 0; i < pLen; i++) {
            p = z[i];
            fv.setRelative(p, p, d, pv);
          }
        }
        function SHPIX(state) {
          const stack = state.stack;
          let loop = state.loop;
          const fv = state.fv;
          const d = stack.pop() / 64;
          const z2 = state.z2;
          while (loop--) {
            const pi = stack.pop();
            const p = z2[pi];
            if (false) {
              console.log(
                state.step,
                (state.loop > 1 ? "loop " + (state.loop - loop) + ": " : "") + "SHPIX[]",
                pi,
                d
              );
            }
            fv.setRelative(p, p, d);
            fv.touch(p);
          }
          state.loop = 1;
        }
        function IP(state) {
          const stack = state.stack;
          const rp1i = state.rp1;
          const rp2i = state.rp2;
          let loop = state.loop;
          const rp1 = state.z0[rp1i];
          const rp2 = state.z1[rp2i];
          const fv = state.fv;
          const pv = state.dpv;
          const z2 = state.z2;
          while (loop--) {
            const pi = stack.pop();
            const p = z2[pi];
            if (false) {
              console.log(
                state.step,
                (state.loop > 1 ? "loop " + (state.loop - loop) + ": " : "") + "IP[]",
                pi,
                rp1i,
                "<->",
                rp2i
              );
            }
            fv.interpolate(p, rp1, rp2, pv);
            fv.touch(p);
          }
          state.loop = 1;
        }
        function MSIRP(a, state) {
          const stack = state.stack;
          const d = stack.pop() / 64;
          const pi = stack.pop();
          const p = state.z1[pi];
          const rp0 = state.z0[state.rp0];
          const fv = state.fv;
          const pv = state.pv;
          fv.setRelative(p, rp0, d, pv);
          fv.touch(p);
          if (false) console.log(state.step, "MSIRP[" + a + "]", d, pi);
          state.rp1 = state.rp0;
          state.rp2 = pi;
          if (a) state.rp0 = pi;
        }
        function ALIGNRP(state) {
          const stack = state.stack;
          const rp0i = state.rp0;
          const rp0 = state.z0[rp0i];
          let loop = state.loop;
          const fv = state.fv;
          const pv = state.pv;
          const z1 = state.z1;
          while (loop--) {
            const pi = stack.pop();
            const p = z1[pi];
            if (false) {
              console.log(
                state.step,
                (state.loop > 1 ? "loop " + (state.loop - loop) + ": " : "") + "ALIGNRP[]",
                pi
              );
            }
            fv.setRelative(p, rp0, 0, pv);
            fv.touch(p);
          }
          state.loop = 1;
        }
        function RTDG(state) {
          if (false) console.log(state.step, "RTDG[]");
          state.round = roundToDoubleGrid;
        }
        function MIAP(round, state) {
          const stack = state.stack;
          const n = stack.pop();
          const pi = stack.pop();
          const p = state.z0[pi];
          const fv = state.fv;
          const pv = state.pv;
          let cv = state.cvt[n];
          if (false) {
            console.log(
              state.step,
              "MIAP[" + round + "]",
              n,
              "(",
              cv,
              ")",
              pi
            );
          }
          let d = pv.distance(p, HPZero);
          if (round) {
            if (Math.abs(d - cv) < state.cvCutIn) d = cv;
            d = state.round(d);
          }
          fv.setRelative(p, HPZero, d, pv);
          if (state.zp0 === 0) {
            p.xo = p.x;
            p.yo = p.y;
          }
          fv.touch(p);
          state.rp0 = state.rp1 = pi;
        }
        function NPUSHB(state) {
          const prog = state.prog;
          let ip = state.ip;
          const stack = state.stack;
          const n = prog[++ip];
          if (false) console.log(state.step, "NPUSHB[]", n);
          for (let i = 0; i < n; i++) stack.push(prog[++ip]);
          state.ip = ip;
        }
        function NPUSHW(state) {
          let ip = state.ip;
          const prog = state.prog;
          const stack = state.stack;
          const n = prog[++ip];
          if (false) console.log(state.step, "NPUSHW[]", n);
          for (let i = 0; i < n; i++) {
            let w = prog[++ip] << 8 | prog[++ip];
            if (w & 32768) w = -((w ^ 65535) + 1);
            stack.push(w);
          }
          state.ip = ip;
        }
        function WS(state) {
          const stack = state.stack;
          let store = state.store;
          if (!store) store = state.store = [];
          const v = stack.pop();
          const l = stack.pop();
          if (false) console.log(state.step, "WS", v, l);
          store[l] = v;
        }
        function RS(state) {
          const stack = state.stack;
          const store = state.store;
          const l = stack.pop();
          if (false) console.log(state.step, "RS", l);
          const v = store && store[l] || 0;
          stack.push(v);
        }
        function WCVTP(state) {
          const stack = state.stack;
          const v = stack.pop();
          const l = stack.pop();
          if (false) console.log(state.step, "WCVTP", v, l);
          state.cvt[l] = v / 64;
        }
        function RCVT(state) {
          const stack = state.stack;
          const cvte = stack.pop();
          if (false) console.log(state.step, "RCVT", cvte);
          stack.push(state.cvt[cvte] * 64);
        }
        function GC(a, state) {
          const stack = state.stack;
          const pi = stack.pop();
          const p = state.z2[pi];
          if (false) console.log(state.step, "GC[" + a + "]", pi);
          stack.push(state.dpv.distance(p, HPZero, a, false) * 64);
        }
        function MD(a, state) {
          const stack = state.stack;
          const pi2 = stack.pop();
          const pi1 = stack.pop();
          const p2 = state.z1[pi2];
          const p1 = state.z0[pi1];
          const d = state.dpv.distance(p1, p2, a, a);
          if (false) console.log(state.step, "MD[" + a + "]", pi2, pi1, "->", d);
          state.stack.push(Math.round(d * 64));
        }
        function MPPEM(state) {
          if (false) console.log(state.step, "MPPEM[]");
          state.stack.push(state.ppem);
        }
        function FLIPON(state) {
          if (false) console.log(state.step, "FLIPON[]");
          state.autoFlip = true;
        }
        function LT(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "LT[]", e2, e1);
          stack.push(e1 < e2 ? 1 : 0);
        }
        function LTEQ(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "LTEQ[]", e2, e1);
          stack.push(e1 <= e2 ? 1 : 0);
        }
        function GT(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "GT[]", e2, e1);
          stack.push(e1 > e2 ? 1 : 0);
        }
        function GTEQ(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "GTEQ[]", e2, e1);
          stack.push(e1 >= e2 ? 1 : 0);
        }
        function EQ(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "EQ[]", e2, e1);
          stack.push(e2 === e1 ? 1 : 0);
        }
        function NEQ(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "NEQ[]", e2, e1);
          stack.push(e2 !== e1 ? 1 : 0);
        }
        function ODD(state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "ODD[]", n);
          stack.push(Math.trunc(n) & 1 ? 1 : 0);
        }
        function EVEN(state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "EVEN[]", n);
          stack.push(Math.trunc(n) & 1 ? 0 : 1);
        }
        function IF(state) {
          let test = state.stack.pop();
          let ins;
          if (false) console.log(state.step, "IF[]", test);
          if (!test) {
            skip(state, true);
            if (false) console.log(state.step, ins === 27 ? "ELSE[]" : "EIF[]");
          }
        }
        function EIF(state) {
          if (false) console.log(state.step, "EIF[]");
        }
        function AND(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "AND[]", e2, e1);
          stack.push(e2 && e1 ? 1 : 0);
        }
        function OR(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "OR[]", e2, e1);
          stack.push(e2 || e1 ? 1 : 0);
        }
        function NOT(state) {
          const stack = state.stack;
          const e = stack.pop();
          if (false) console.log(state.step, "NOT[]", e);
          stack.push(e ? 0 : 1);
        }
        function DELTAP123(b, state) {
          const stack = state.stack;
          const n = stack.pop();
          const fv = state.fv;
          const pv = state.pv;
          const ppem = state.ppem;
          const base = state.deltaBase + (b - 1) * 16;
          const ds = state.deltaShift;
          const z0 = state.z0;
          if (false) console.log(state.step, "DELTAP[" + b + "]", n, stack);
          for (let i = 0; i < n; i++) {
            const pi = stack.pop();
            const arg = stack.pop();
            const appem = base + ((arg & 240) >> 4);
            if (appem !== ppem) continue;
            let mag = (arg & 15) - 8;
            if (mag >= 0) mag++;
            if (false) console.log(state.step, "DELTAPFIX", pi, "by", mag * ds);
            const p = z0[pi];
            fv.setRelative(p, p, mag * ds, pv);
          }
        }
        function SDB(state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "SDB[]", n);
          state.deltaBase = n;
        }
        function SDS(state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "SDS[]", n);
          state.deltaShift = Math.pow(0.5, n);
        }
        function ADD(state) {
          const stack = state.stack;
          const n2 = stack.pop();
          const n1 = stack.pop();
          if (false) console.log(state.step, "ADD[]", n2, n1);
          stack.push(n1 + n2);
        }
        function SUB(state) {
          const stack = state.stack;
          const n2 = stack.pop();
          const n1 = stack.pop();
          if (false) console.log(state.step, "SUB[]", n2, n1);
          stack.push(n1 - n2);
        }
        function DIV(state) {
          const stack = state.stack;
          const n2 = stack.pop();
          const n1 = stack.pop();
          if (false) console.log(state.step, "DIV[]", n2, n1);
          stack.push(n1 * 64 / n2);
        }
        function MUL(state) {
          const stack = state.stack;
          const n2 = stack.pop();
          const n1 = stack.pop();
          if (false) console.log(state.step, "MUL[]", n2, n1);
          stack.push(n1 * n2 / 64);
        }
        function ABS(state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "ABS[]", n);
          stack.push(Math.abs(n));
        }
        function NEG(state) {
          const stack = state.stack;
          let n = stack.pop();
          if (false) console.log(state.step, "NEG[]", n);
          stack.push(-n);
        }
        function FLOOR(state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "FLOOR[]", n);
          stack.push(Math.floor(n / 64) * 64);
        }
        function CEILING(state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "CEILING[]", n);
          stack.push(Math.ceil(n / 64) * 64);
        }
        function ROUND(dt, state) {
          const stack = state.stack;
          const n = stack.pop();
          if (false) console.log(state.step, "ROUND[]");
          stack.push(state.round(n / 64) * 64);
        }
        function WCVTF(state) {
          const stack = state.stack;
          const v = stack.pop();
          const l = stack.pop();
          if (false) console.log(state.step, "WCVTF[]", v, l);
          state.cvt[l] = v * state.ppem / state.font.unitsPerEm;
        }
        function DELTAC123(b, state) {
          const stack = state.stack;
          const n = stack.pop();
          const ppem = state.ppem;
          const base = state.deltaBase + (b - 1) * 16;
          const ds = state.deltaShift;
          if (false) console.log(state.step, "DELTAC[" + b + "]", n, stack);
          for (let i = 0; i < n; i++) {
            const c = stack.pop();
            const arg = stack.pop();
            const appem = base + ((arg & 240) >> 4);
            if (appem !== ppem) continue;
            let mag = (arg & 15) - 8;
            if (mag >= 0) mag++;
            const delta = mag * ds;
            if (false) console.log(state.step, "DELTACFIX", c, "by", delta);
            state.cvt[c] += delta;
          }
        }
        function SROUND(state) {
          let n = state.stack.pop();
          if (false) console.log(state.step, "SROUND[]", n);
          state.round = roundSuper;
          let period;
          switch (n & 192) {
            case 0:
              period = 0.5;
              break;
            case 64:
              period = 1;
              break;
            case 128:
              period = 2;
              break;
            default:
              throw new Error("invalid SROUND value");
          }
          state.srPeriod = period;
          switch (n & 48) {
            case 0:
              state.srPhase = 0;
              break;
            case 16:
              state.srPhase = 0.25 * period;
              break;
            case 32:
              state.srPhase = 0.5 * period;
              break;
            case 48:
              state.srPhase = 0.75 * period;
              break;
            default:
              throw new Error("invalid SROUND value");
          }
          n &= 15;
          if (n === 0) state.srThreshold = 0;
          else state.srThreshold = (n / 8 - 0.5) * period;
        }
        function S45ROUND(state) {
          let n = state.stack.pop();
          if (false) console.log(state.step, "S45ROUND[]", n);
          state.round = roundSuper;
          let period;
          switch (n & 192) {
            case 0:
              period = Math.sqrt(2) / 2;
              break;
            case 64:
              period = Math.sqrt(2);
              break;
            case 128:
              period = 2 * Math.sqrt(2);
              break;
            default:
              throw new Error("invalid S45ROUND value");
          }
          state.srPeriod = period;
          switch (n & 48) {
            case 0:
              state.srPhase = 0;
              break;
            case 16:
              state.srPhase = 0.25 * period;
              break;
            case 32:
              state.srPhase = 0.5 * period;
              break;
            case 48:
              state.srPhase = 0.75 * period;
              break;
            default:
              throw new Error("invalid S45ROUND value");
          }
          n &= 15;
          if (n === 0) state.srThreshold = 0;
          else state.srThreshold = (n / 8 - 0.5) * period;
        }
        function ROFF(state) {
          if (false) console.log(state.step, "ROFF[]");
          state.round = roundOff;
        }
        function RUTG(state) {
          if (false) console.log(state.step, "RUTG[]");
          state.round = roundUpToGrid;
        }
        function RDTG(state) {
          if (false) console.log(state.step, "RDTG[]");
          state.round = roundDownToGrid;
        }
        function SCANCTRL(state) {
          const n = state.stack.pop();
          if (false) console.log(state.step, "SCANCTRL[]", n);
        }
        function SDPVTL(a, state) {
          const stack = state.stack;
          const p2i = stack.pop();
          const p1i = stack.pop();
          const p2 = state.z2[p2i];
          const p1 = state.z1[p1i];
          if (false) console.log(state.step, "SDPVTL[" + a + "]", p2i, p1i);
          let dx;
          let dy;
          if (!a) {
            dx = p1.x - p2.x;
            dy = p1.y - p2.y;
          } else {
            dx = p2.y - p1.y;
            dy = p1.x - p2.x;
          }
          state.dpv = getUnitVector(dx, dy);
        }
        function GETINFO(state) {
          const stack = state.stack;
          const sel = stack.pop();
          let r = 0;
          if (false) console.log(state.step, "GETINFO[]", sel);
          if (sel & 1) r = 35;
          if (sel & 32) r |= 4096;
          stack.push(r);
        }
        function ROLL(state) {
          const stack = state.stack;
          const a = stack.pop();
          const b = stack.pop();
          const c = stack.pop();
          if (false) console.log(state.step, "ROLL[]");
          stack.push(b);
          stack.push(a);
          stack.push(c);
        }
        function MAX(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "MAX[]", e2, e1);
          stack.push(Math.max(e1, e2));
        }
        function MIN(state) {
          const stack = state.stack;
          const e2 = stack.pop();
          const e1 = stack.pop();
          if (false) console.log(state.step, "MIN[]", e2, e1);
          stack.push(Math.min(e1, e2));
        }
        function SCANTYPE(state) {
          const n = state.stack.pop();
          if (false) console.log(state.step, "SCANTYPE[]", n);
        }
        function INSTCTRL(state) {
          const s = state.stack.pop();
          let v = state.stack.pop();
          if (false) console.log(state.step, "INSTCTRL[]", s, v);
          switch (s) {
            case 1:
              state.inhibitGridFit = !!v;
              return;
            case 2:
              state.ignoreCvt = !!v;
              return;
            default:
              throw new Error("invalid INSTCTRL[] selector");
          }
        }
        function PUSHB(n, state) {
          const stack = state.stack;
          const prog = state.prog;
          let ip = state.ip;
          if (false) console.log(state.step, "PUSHB[" + n + "]");
          for (let i = 0; i < n; i++) stack.push(prog[++ip]);
          state.ip = ip;
        }
        function PUSHW(n, state) {
          let ip = state.ip;
          const prog = state.prog;
          const stack = state.stack;
          if (false) console.log(state.ip, "PUSHW[" + n + "]");
          for (let i = 0; i < n; i++) {
            let w = prog[++ip] << 8 | prog[++ip];
            if (w & 32768) w = -((w ^ 65535) + 1);
            stack.push(w);
          }
          state.ip = ip;
        }
        function MDRP_MIRP(indirect, setRp0, keepD, ro, dt, state) {
          const stack = state.stack;
          const cvte = indirect && stack.pop();
          const pi = stack.pop();
          const rp0i = state.rp0;
          const rp = state.z0[rp0i];
          const p = state.z1[pi];
          const md = state.minDis;
          const fv = state.fv;
          const pv = state.dpv;
          let od;
          let d;
          let sign;
          let cv;
          d = od = pv.distance(p, rp, true, true);
          sign = d >= 0 ? 1 : -1;
          d = Math.abs(d);
          if (indirect) {
            cv = state.cvt[cvte];
            if (ro && Math.abs(d - cv) < state.cvCutIn) d = cv;
          }
          if (keepD && d < md) d = md;
          if (ro) d = state.round(d);
          fv.setRelative(p, rp, sign * d, pv);
          fv.touch(p);
          if (false) {
            console.log(
              state.step,
              (indirect ? "MIRP[" : "MDRP[") + (setRp0 ? "M" : "m") + (keepD ? ">" : "_") + (ro ? "R" : "_") + (dt === 0 ? "Gr" : dt === 1 ? "Bl" : dt === 2 ? "Wh" : "") + "]",
              indirect ? cvte + "(" + state.cvt[cvte] + "," + cv + ")" : "",
              pi,
              "(d =",
              od,
              "->",
              sign * d,
              ")"
            );
          }
          state.rp1 = state.rp0;
          state.rp2 = pi;
          if (setRp0) state.rp0 = pi;
        }
        instructionTable = [
          /* 0x00 */
          SVTCA.bind(void 0, yUnitVector),
          /* 0x01 */
          SVTCA.bind(void 0, xUnitVector),
          /* 0x02 */
          SPVTCA.bind(void 0, yUnitVector),
          /* 0x03 */
          SPVTCA.bind(void 0, xUnitVector),
          /* 0x04 */
          SFVTCA.bind(void 0, yUnitVector),
          /* 0x05 */
          SFVTCA.bind(void 0, xUnitVector),
          /* 0x06 */
          SPVTL.bind(void 0, 0),
          /* 0x07 */
          SPVTL.bind(void 0, 1),
          /* 0x08 */
          SFVTL.bind(void 0, 0),
          /* 0x09 */
          SFVTL.bind(void 0, 1),
          /* 0x0A */
          SPVFS,
          /* 0x0B */
          SFVFS,
          /* 0x0C */
          GPV,
          /* 0x0D */
          GFV,
          /* 0x0E */
          SFVTPV,
          /* 0x0F */
          ISECT,
          /* 0x10 */
          SRP0,
          /* 0x11 */
          SRP1,
          /* 0x12 */
          SRP2,
          /* 0x13 */
          SZP0,
          /* 0x14 */
          SZP1,
          /* 0x15 */
          SZP2,
          /* 0x16 */
          SZPS,
          /* 0x17 */
          SLOOP,
          /* 0x18 */
          RTG,
          /* 0x19 */
          RTHG,
          /* 0x1A */
          SMD,
          /* 0x1B */
          ELSE,
          /* 0x1C */
          JMPR,
          /* 0x1D */
          SCVTCI,
          /* 0x1E */
          void 0,
          // TODO SSWCI
          /* 0x1F */
          void 0,
          // TODO SSW
          /* 0x20 */
          DUP,
          /* 0x21 */
          POP,
          /* 0x22 */
          CLEAR,
          /* 0x23 */
          SWAP,
          /* 0x24 */
          DEPTH,
          /* 0x25 */
          CINDEX,
          /* 0x26 */
          MINDEX,
          /* 0x27 */
          void 0,
          // TODO ALIGNPTS
          /* 0x28 */
          void 0,
          /* 0x29 */
          void 0,
          // TODO UTP
          /* 0x2A */
          LOOPCALL,
          /* 0x2B */
          CALL,
          /* 0x2C */
          FDEF,
          /* 0x2D */
          void 0,
          // ENDF (eaten by FDEF)
          /* 0x2E */
          MDAP.bind(void 0, 0),
          /* 0x2F */
          MDAP.bind(void 0, 1),
          /* 0x30 */
          IUP.bind(void 0, yUnitVector),
          /* 0x31 */
          IUP.bind(void 0, xUnitVector),
          /* 0x32 */
          SHP.bind(void 0, 0),
          /* 0x33 */
          SHP.bind(void 0, 1),
          /* 0x34 */
          SHC.bind(void 0, 0),
          /* 0x35 */
          SHC.bind(void 0, 1),
          /* 0x36 */
          SHZ.bind(void 0, 0),
          /* 0x37 */
          SHZ.bind(void 0, 1),
          /* 0x38 */
          SHPIX,
          /* 0x39 */
          IP,
          /* 0x3A */
          MSIRP.bind(void 0, 0),
          /* 0x3B */
          MSIRP.bind(void 0, 1),
          /* 0x3C */
          ALIGNRP,
          /* 0x3D */
          RTDG,
          /* 0x3E */
          MIAP.bind(void 0, 0),
          /* 0x3F */
          MIAP.bind(void 0, 1),
          /* 0x40 */
          NPUSHB,
          /* 0x41 */
          NPUSHW,
          /* 0x42 */
          WS,
          /* 0x43 */
          RS,
          /* 0x44 */
          WCVTP,
          /* 0x45 */
          RCVT,
          /* 0x46 */
          GC.bind(void 0, 0),
          /* 0x47 */
          GC.bind(void 0, 1),
          /* 0x48 */
          void 0,
          // TODO SCFS
          /* 0x49 */
          MD.bind(void 0, 0),
          /* 0x4A */
          MD.bind(void 0, 1),
          /* 0x4B */
          MPPEM,
          /* 0x4C */
          void 0,
          // TODO MPS
          /* 0x4D */
          FLIPON,
          /* 0x4E */
          void 0,
          // TODO FLIPOFF
          /* 0x4F */
          void 0,
          // TODO DEBUG
          /* 0x50 */
          LT,
          /* 0x51 */
          LTEQ,
          /* 0x52 */
          GT,
          /* 0x53 */
          GTEQ,
          /* 0x54 */
          EQ,
          /* 0x55 */
          NEQ,
          /* 0x56 */
          ODD,
          /* 0x57 */
          EVEN,
          /* 0x58 */
          IF,
          /* 0x59 */
          EIF,
          /* 0x5A */
          AND,
          /* 0x5B */
          OR,
          /* 0x5C */
          NOT,
          /* 0x5D */
          DELTAP123.bind(void 0, 1),
          /* 0x5E */
          SDB,
          /* 0x5F */
          SDS,
          /* 0x60 */
          ADD,
          /* 0x61 */
          SUB,
          /* 0x62 */
          DIV,
          /* 0x63 */
          MUL,
          /* 0x64 */
          ABS,
          /* 0x65 */
          NEG,
          /* 0x66 */
          FLOOR,
          /* 0x67 */
          CEILING,
          /* 0x68 */
          ROUND.bind(void 0, 0),
          /* 0x69 */
          ROUND.bind(void 0, 1),
          /* 0x6A */
          ROUND.bind(void 0, 2),
          /* 0x6B */
          ROUND.bind(void 0, 3),
          /* 0x6C */
          void 0,
          // TODO NROUND[ab]
          /* 0x6D */
          void 0,
          // TODO NROUND[ab]
          /* 0x6E */
          void 0,
          // TODO NROUND[ab]
          /* 0x6F */
          void 0,
          // TODO NROUND[ab]
          /* 0x70 */
          WCVTF,
          /* 0x71 */
          DELTAP123.bind(void 0, 2),
          /* 0x72 */
          DELTAP123.bind(void 0, 3),
          /* 0x73 */
          DELTAC123.bind(void 0, 1),
          /* 0x74 */
          DELTAC123.bind(void 0, 2),
          /* 0x75 */
          DELTAC123.bind(void 0, 3),
          /* 0x76 */
          SROUND,
          /* 0x77 */
          S45ROUND,
          /* 0x78 */
          void 0,
          // TODO JROT[]
          /* 0x79 */
          void 0,
          // TODO JROF[]
          /* 0x7A */
          ROFF,
          /* 0x7B */
          void 0,
          /* 0x7C */
          RUTG,
          /* 0x7D */
          RDTG,
          /* 0x7E */
          POP,
          // actually SANGW, supposed to do only a pop though
          /* 0x7F */
          POP,
          // actually AA, supposed to do only a pop though
          /* 0x80 */
          void 0,
          // TODO FLIPPT
          /* 0x81 */
          void 0,
          // TODO FLIPRGON
          /* 0x82 */
          void 0,
          // TODO FLIPRGOFF
          /* 0x83 */
          void 0,
          /* 0x84 */
          void 0,
          /* 0x85 */
          SCANCTRL,
          /* 0x86 */
          SDPVTL.bind(void 0, 0),
          /* 0x87 */
          SDPVTL.bind(void 0, 1),
          /* 0x88 */
          GETINFO,
          /* 0x89 */
          void 0,
          // TODO IDEF
          /* 0x8A */
          ROLL,
          /* 0x8B */
          MAX,
          /* 0x8C */
          MIN,
          /* 0x8D */
          SCANTYPE,
          /* 0x8E */
          INSTCTRL,
          /* 0x8F */
          void 0,
          /* 0x90 */
          void 0,
          /* 0x91 */
          void 0,
          /* 0x92 */
          void 0,
          /* 0x93 */
          void 0,
          /* 0x94 */
          void 0,
          /* 0x95 */
          void 0,
          /* 0x96 */
          void 0,
          /* 0x97 */
          void 0,
          /* 0x98 */
          void 0,
          /* 0x99 */
          void 0,
          /* 0x9A */
          void 0,
          /* 0x9B */
          void 0,
          /* 0x9C */
          void 0,
          /* 0x9D */
          void 0,
          /* 0x9E */
          void 0,
          /* 0x9F */
          void 0,
          /* 0xA0 */
          void 0,
          /* 0xA1 */
          void 0,
          /* 0xA2 */
          void 0,
          /* 0xA3 */
          void 0,
          /* 0xA4 */
          void 0,
          /* 0xA5 */
          void 0,
          /* 0xA6 */
          void 0,
          /* 0xA7 */
          void 0,
          /* 0xA8 */
          void 0,
          /* 0xA9 */
          void 0,
          /* 0xAA */
          void 0,
          /* 0xAB */
          void 0,
          /* 0xAC */
          void 0,
          /* 0xAD */
          void 0,
          /* 0xAE */
          void 0,
          /* 0xAF */
          void 0,
          /* 0xB0 */
          PUSHB.bind(void 0, 1),
          /* 0xB1 */
          PUSHB.bind(void 0, 2),
          /* 0xB2 */
          PUSHB.bind(void 0, 3),
          /* 0xB3 */
          PUSHB.bind(void 0, 4),
          /* 0xB4 */
          PUSHB.bind(void 0, 5),
          /* 0xB5 */
          PUSHB.bind(void 0, 6),
          /* 0xB6 */
          PUSHB.bind(void 0, 7),
          /* 0xB7 */
          PUSHB.bind(void 0, 8),
          /* 0xB8 */
          PUSHW.bind(void 0, 1),
          /* 0xB9 */
          PUSHW.bind(void 0, 2),
          /* 0xBA */
          PUSHW.bind(void 0, 3),
          /* 0xBB */
          PUSHW.bind(void 0, 4),
          /* 0xBC */
          PUSHW.bind(void 0, 5),
          /* 0xBD */
          PUSHW.bind(void 0, 6),
          /* 0xBE */
          PUSHW.bind(void 0, 7),
          /* 0xBF */
          PUSHW.bind(void 0, 8),
          /* 0xC0 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 0, 0),
          /* 0xC1 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 0, 1),
          /* 0xC2 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 0, 2),
          /* 0xC3 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 0, 3),
          /* 0xC4 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 1, 0),
          /* 0xC5 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 1, 1),
          /* 0xC6 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 1, 2),
          /* 0xC7 */
          MDRP_MIRP.bind(void 0, 0, 0, 0, 1, 3),
          /* 0xC8 */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 0, 0),
          /* 0xC9 */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 0, 1),
          /* 0xCA */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 0, 2),
          /* 0xCB */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 0, 3),
          /* 0xCC */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 1, 0),
          /* 0xCD */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 1, 1),
          /* 0xCE */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 1, 2),
          /* 0xCF */
          MDRP_MIRP.bind(void 0, 0, 0, 1, 1, 3),
          /* 0xD0 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 0, 0),
          /* 0xD1 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 0, 1),
          /* 0xD2 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 0, 2),
          /* 0xD3 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 0, 3),
          /* 0xD4 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 1, 0),
          /* 0xD5 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 1, 1),
          /* 0xD6 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 1, 2),
          /* 0xD7 */
          MDRP_MIRP.bind(void 0, 0, 1, 0, 1, 3),
          /* 0xD8 */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 0, 0),
          /* 0xD9 */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 0, 1),
          /* 0xDA */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 0, 2),
          /* 0xDB */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 0, 3),
          /* 0xDC */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 1, 0),
          /* 0xDD */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 1, 1),
          /* 0xDE */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 1, 2),
          /* 0xDF */
          MDRP_MIRP.bind(void 0, 0, 1, 1, 1, 3),
          /* 0xE0 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 0, 0),
          /* 0xE1 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 0, 1),
          /* 0xE2 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 0, 2),
          /* 0xE3 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 0, 3),
          /* 0xE4 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 1, 0),
          /* 0xE5 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 1, 1),
          /* 0xE6 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 1, 2),
          /* 0xE7 */
          MDRP_MIRP.bind(void 0, 1, 0, 0, 1, 3),
          /* 0xE8 */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 0, 0),
          /* 0xE9 */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 0, 1),
          /* 0xEA */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 0, 2),
          /* 0xEB */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 0, 3),
          /* 0xEC */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 1, 0),
          /* 0xED */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 1, 1),
          /* 0xEE */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 1, 2),
          /* 0xEF */
          MDRP_MIRP.bind(void 0, 1, 0, 1, 1, 3),
          /* 0xF0 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 0, 0),
          /* 0xF1 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 0, 1),
          /* 0xF2 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 0, 2),
          /* 0xF3 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 0, 3),
          /* 0xF4 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 1, 0),
          /* 0xF5 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 1, 1),
          /* 0xF6 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 1, 2),
          /* 0xF7 */
          MDRP_MIRP.bind(void 0, 1, 1, 0, 1, 3),
          /* 0xF8 */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 0, 0),
          /* 0xF9 */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 0, 1),
          /* 0xFA */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 0, 2),
          /* 0xFB */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 0, 3),
          /* 0xFC */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 1, 0),
          /* 0xFD */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 1, 1),
          /* 0xFE */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 1, 2),
          /* 0xFF */
          MDRP_MIRP.bind(void 0, 1, 1, 1, 1, 3)
        ];
        var hintingtt_default = Hinting;
        function Token(char) {
          this.char = char;
          this.state = {};
          this.activeState = null;
        }
        function ContextRange(startIndex, endOffset, contextName) {
          this.contextName = contextName;
          this.startIndex = startIndex;
          this.endOffset = endOffset;
        }
        function ContextChecker(contextName, checkStart, checkEnd) {
          this.contextName = contextName;
          this.openRange = null;
          this.ranges = [];
          this.checkStart = checkStart;
          this.checkEnd = checkEnd;
        }
        function ContextParams(context, currentIndex) {
          this.context = context;
          this.index = currentIndex;
          this.length = context.length;
          this.current = context[currentIndex];
          this.backtrack = context.slice(0, currentIndex);
          this.lookahead = context.slice(currentIndex + 1);
        }
        function Event(eventId) {
          this.eventId = eventId;
          this.subscribers = [];
        }
        function initializeCoreEvents(events) {
          const coreEvents = [
            "start",
            "end",
            "next",
            "newToken",
            "contextStart",
            "contextEnd",
            "insertToken",
            "removeToken",
            "removeRange",
            "replaceToken",
            "replaceRange",
            "composeRUD",
            "updateContextsRanges"
          ];
          for (let i = 0; i < coreEvents.length; i++) {
            const eventId = coreEvents[i];
            Object.defineProperty(this.events, eventId, {
              value: new Event(eventId)
            });
          }
          if (events) {
            for (let i = 0; i < coreEvents.length; i++) {
              const eventId = coreEvents[i];
              const event = events[eventId];
              if (typeof event === "function") {
                this.events[eventId].subscribe(event);
              }
            }
          }
          const requiresContextUpdate = [
            "insertToken",
            "removeToken",
            "removeRange",
            "replaceToken",
            "replaceRange",
            "composeRUD"
          ];
          for (let i = 0; i < requiresContextUpdate.length; i++) {
            const eventId = requiresContextUpdate[i];
            this.events[eventId].subscribe(
              this.updateContextsRanges
            );
          }
        }
        function Tokenizer(events) {
          this.tokens = [];
          this.registeredContexts = {};
          this.contextCheckers = [];
          this.events = {};
          this.registeredModifiers = [];
          initializeCoreEvents.call(this, events);
        }
        Token.prototype.setState = function(key, value) {
          this.state[key] = value;
          this.activeState = { key, value: this.state[key] };
          return this.activeState;
        };
        Token.prototype.getState = function(stateId) {
          return this.state[stateId] || null;
        };
        Tokenizer.prototype.inboundIndex = function(index) {
          return index >= 0 && index < this.tokens.length;
        };
        Tokenizer.prototype.composeRUD = function(RUDs) {
          const silent = true;
          const state = RUDs.map((RUD) => this[RUD[0]].apply(this, RUD.slice(1).concat(silent)));
          const hasFAILObject = (obj) => typeof obj === "object" && Object.prototype.hasOwnProperty.call(obj, "FAIL");
          if (state.every(hasFAILObject)) {
            return {
              FAIL: "composeRUD: one or more operations hasn't completed successfully",
              report: state.filter(hasFAILObject)
            };
          }
          this.dispatch("composeRUD", [state.filter((op) => !hasFAILObject(op))]);
        };
        Tokenizer.prototype.replaceRange = function(startIndex, offset, tokens, silent) {
          offset = offset !== null ? offset : this.tokens.length;
          const isTokenType = tokens.every((token) => token instanceof Token);
          if (!isNaN(startIndex) && this.inboundIndex(startIndex) && isTokenType) {
            const replaced = this.tokens.splice.apply(
              this.tokens,
              [startIndex, offset].concat(tokens)
            );
            if (!silent) this.dispatch("replaceToken", [startIndex, offset, tokens]);
            return [replaced, tokens];
          } else {
            return { FAIL: "replaceRange: invalid tokens or startIndex." };
          }
        };
        Tokenizer.prototype.replaceToken = function(index, token, silent) {
          if (!isNaN(index) && this.inboundIndex(index) && token instanceof Token) {
            const replaced = this.tokens.splice(index, 1, token);
            if (!silent) this.dispatch("replaceToken", [index, token]);
            return [replaced[0], token];
          } else {
            return { FAIL: "replaceToken: invalid token or index." };
          }
        };
        Tokenizer.prototype.removeRange = function(startIndex, offset, silent) {
          offset = !isNaN(offset) ? offset : this.tokens.length;
          const tokens = this.tokens.splice(startIndex, offset);
          if (!silent) this.dispatch("removeRange", [tokens, startIndex, offset]);
          return tokens;
        };
        Tokenizer.prototype.removeToken = function(index, silent) {
          if (!isNaN(index) && this.inboundIndex(index)) {
            const token = this.tokens.splice(index, 1);
            if (!silent) this.dispatch("removeToken", [token, index]);
            return token;
          } else {
            return { FAIL: "removeToken: invalid token index." };
          }
        };
        Tokenizer.prototype.insertToken = function(tokens, index, silent) {
          const tokenType = tokens.every(
            (token) => token instanceof Token
          );
          if (tokenType) {
            this.tokens.splice.apply(
              this.tokens,
              [index, 0].concat(tokens)
            );
            if (!silent) this.dispatch("insertToken", [tokens, index]);
            return tokens;
          } else {
            return { FAIL: "insertToken: invalid token(s)." };
          }
        };
        Tokenizer.prototype.registerModifier = function(modifierId, condition, modifier) {
          this.events.newToken.subscribe(function(token, contextParams) {
            const conditionParams = [token, contextParams];
            const canApplyModifier = condition === null || condition.apply(this, conditionParams) === true;
            const modifierParams = [token, contextParams];
            if (canApplyModifier) {
              let newStateValue = modifier.apply(this, modifierParams);
              token.setState(modifierId, newStateValue);
            }
          });
          this.registeredModifiers.push(modifierId);
        };
        Event.prototype.subscribe = function(eventHandler) {
          if (typeof eventHandler === "function") {
            return this.subscribers.push(eventHandler) - 1;
          } else {
            return { FAIL: `invalid '${this.eventId}' event handler` };
          }
        };
        Event.prototype.unsubscribe = function(subsId) {
          this.subscribers.splice(subsId, 1);
        };
        ContextParams.prototype.setCurrentIndex = function(index) {
          this.index = index;
          this.current = this.context[index];
          this.backtrack = this.context.slice(0, index);
          this.lookahead = this.context.slice(index + 1);
        };
        ContextParams.prototype.get = function(offset) {
          switch (true) {
            case offset === 0:
              return this.current;
            case (offset < 0 && Math.abs(offset) <= this.backtrack.length):
              return this.backtrack.slice(offset)[0];
            case (offset > 0 && offset <= this.lookahead.length):
              return this.lookahead[offset - 1];
            default:
              return null;
          }
        };
        Tokenizer.prototype.rangeToText = function(range) {
          if (range instanceof ContextRange) {
            return this.getRangeTokens(range).map((token) => token.char).join("");
          }
        };
        Tokenizer.prototype.getText = function() {
          return this.tokens.map((token) => token.char).join("");
        };
        Tokenizer.prototype.getContext = function(contextName) {
          let context = this.registeredContexts[contextName];
          return context ? context : null;
        };
        Tokenizer.prototype.on = function(eventName, eventHandler) {
          const event = this.events[eventName];
          if (event) {
            return event.subscribe(eventHandler);
          } else {
            return null;
          }
        };
        Tokenizer.prototype.dispatch = function(eventName, args) {
          const event = this.events[eventName];
          if (event instanceof Event) {
            for (let i = 0; i < event.subscribers.length; i++) {
              const subscriber = event.subscribers[i];
              subscriber.apply(this, args || []);
            }
          }
        };
        Tokenizer.prototype.registerContextChecker = function(contextName, contextStartCheck, contextEndCheck) {
          if (this.getContext(contextName)) return {
            FAIL: `context name '${contextName}' is already registered.`
          };
          if (typeof contextStartCheck !== "function") return {
            FAIL: "missing context start check."
          };
          if (typeof contextEndCheck !== "function") return {
            FAIL: "missing context end check."
          };
          const contextCheckers = new ContextChecker(
            contextName,
            contextStartCheck,
            contextEndCheck
          );
          this.registeredContexts[contextName] = contextCheckers;
          this.contextCheckers.push(contextCheckers);
          return contextCheckers;
        };
        Tokenizer.prototype.getRangeTokens = function(range) {
          const endIndex = range.startIndex + range.endOffset;
          return [].concat(
            this.tokens.slice(range.startIndex, endIndex)
          );
        };
        Tokenizer.prototype.getContextRanges = function(contextName) {
          const context = this.getContext(contextName);
          if (context) {
            return context.ranges;
          } else {
            return { FAIL: `context checker '${contextName}' is not registered.` };
          }
        };
        Tokenizer.prototype.resetContextsRanges = function() {
          const registeredContexts = this.registeredContexts;
          for (const contextName in registeredContexts) {
            if (Object.prototype.hasOwnProperty.call(registeredContexts, contextName)) {
              const context = registeredContexts[contextName];
              context.ranges = [];
            }
          }
        };
        Tokenizer.prototype.updateContextsRanges = function() {
          this.resetContextsRanges();
          const chars = this.tokens.map((token) => token.char);
          for (let i = 0; i < chars.length; i++) {
            const contextParams = new ContextParams(chars, i);
            this.runContextCheck(contextParams);
          }
          this.dispatch("updateContextsRanges", [this.registeredContexts]);
        };
        Tokenizer.prototype.setEndOffset = function(offset, contextName) {
          const startIndex = this.getContext(contextName).openRange.startIndex;
          let range = new ContextRange(startIndex, offset, contextName);
          const ranges = this.getContext(contextName).ranges;
          range.rangeId = `${contextName}.${ranges.length}`;
          ranges.push(range);
          this.getContext(contextName).openRange = null;
          return range;
        };
        Tokenizer.prototype.runContextCheck = function(contextParams) {
          const index = contextParams.index;
          for (let i = 0; i < this.contextCheckers.length; i++) {
            const contextChecker = this.contextCheckers[i];
            let contextName = contextChecker.contextName;
            let openRange = this.getContext(contextName).openRange;
            if (!openRange && contextChecker.checkStart(contextParams)) {
              openRange = new ContextRange(index, null, contextName);
              this.getContext(contextName).openRange = openRange;
              this.dispatch("contextStart", [contextName, index]);
            }
            if (!!openRange && contextChecker.checkEnd(contextParams)) {
              const offset = index - openRange.startIndex + 1;
              const range = this.setEndOffset(offset, contextName);
              this.dispatch("contextEnd", [contextName, range]);
            }
          }
        };
        Tokenizer.prototype.tokenize = function(text) {
          this.tokens = [];
          this.resetContextsRanges();
          let chars = Array.from(text);
          this.dispatch("start");
          for (let i = 0; i < chars.length; i++) {
            const char = chars[i];
            const contextParams = new ContextParams(chars, i);
            this.dispatch("next", [contextParams]);
            this.runContextCheck(contextParams);
            let token = new Token(char);
            this.tokens.push(token);
            this.dispatch("newToken", [token, contextParams]);
          }
          this.dispatch("end", [this.tokens]);
          return this.tokens;
        };
        var tokenizer_default = Tokenizer;
        function isArabicChar(c) {
          return /[\u0600-\u065F\u066A-\u06D2\u06FA-\u06FF]/.test(c);
        }
        function isIsolatedArabicChar(char) {
          return /[\u0630\u0690\u0621\u0631\u0661\u0671\u0622\u0632\u0672\u0692\u06C2\u0623\u0673\u0693\u06C3\u0624\u0694\u06C4\u0625\u0675\u0695\u06C5\u06E5\u0676\u0696\u06C6\u0627\u0677\u0697\u06C7\u0648\u0688\u0698\u06C8\u0689\u0699\u06C9\u068A\u06CA\u066B\u068B\u06CB\u068C\u068D\u06CD\u06FD\u068E\u06EE\u06FE\u062F\u068F\u06CF\u06EF]/.test(char);
        }
        function isTashkeelArabicChar(char) {
          return /[\u0600-\u0605\u060C-\u060E\u0610-\u061B\u061E\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/.test(char);
        }
        function isThaiChar(c) {
          return /[\u0E00-\u0E7F]/.test(c);
        }
        function isLatinChar(c) {
          return /[A-z]/.test(c);
        }
        function isWhiteSpace(c) {
          return /\s/.test(c);
        }
        function FeatureQuery(font) {
          this.font = font;
          this.features = {};
        }
        function SubstitutionAction(action) {
          this.id = action.id;
          this.tag = action.tag;
          this.substitution = action.substitution;
        }
        function lookupCoverage(glyphIndex, coverage) {
          if (!glyphIndex) return -1;
          switch (coverage.format) {
            case 1:
              return coverage.glyphs.indexOf(glyphIndex);
            case 2: {
              let ranges = coverage.ranges;
              for (let i = 0; i < ranges.length; i++) {
                const range = ranges[i];
                if (glyphIndex >= range.start && glyphIndex <= range.end) {
                  let offset = glyphIndex - range.start;
                  return range.index + offset;
                }
              }
              break;
            }
            default:
              return -1;
          }
          return -1;
        }
        function singleSubstitutionFormat1(glyphIndex, subtable) {
          let substituteIndex = lookupCoverage(glyphIndex, subtable.coverage);
          if (substituteIndex === -1) return null;
          return glyphIndex + subtable.deltaGlyphId;
        }
        function singleSubstitutionFormat2(glyphIndex, subtable) {
          let substituteIndex = lookupCoverage(glyphIndex, subtable.coverage);
          if (substituteIndex === -1) return null;
          return subtable.substitute[substituteIndex];
        }
        function lookupCoverageList(coverageList, contextParams) {
          let lookupList = [];
          for (let i = 0; i < coverageList.length; i++) {
            const coverage = coverageList[i];
            let glyphIndex = contextParams.current;
            glyphIndex = Array.isArray(glyphIndex) ? glyphIndex[0] : glyphIndex;
            const lookupIndex = lookupCoverage(glyphIndex, coverage);
            if (lookupIndex !== -1) {
              lookupList.push(lookupIndex);
            }
          }
          if (lookupList.length !== coverageList.length) return -1;
          return lookupList;
        }
        function chainingSubstitutionFormat3(contextParams, subtable) {
          const lookupsCount = subtable.inputCoverage.length + subtable.lookaheadCoverage.length + subtable.backtrackCoverage.length;
          if (contextParams.context.length < lookupsCount) return [];
          let inputLookups = lookupCoverageList(
            subtable.inputCoverage,
            contextParams
          );
          if (inputLookups === -1) return [];
          const lookaheadOffset = subtable.inputCoverage.length - 1;
          if (contextParams.lookahead.length < subtable.lookaheadCoverage.length) return [];
          let lookaheadContext = contextParams.lookahead.slice(lookaheadOffset);
          while (lookaheadContext.length && isTashkeelArabicChar(lookaheadContext[0].char)) {
            lookaheadContext.shift();
          }
          const lookaheadParams = new ContextParams(lookaheadContext, 0);
          let lookaheadLookups = lookupCoverageList(
            subtable.lookaheadCoverage,
            lookaheadParams
          );
          let backtrackContext = [].concat(contextParams.backtrack);
          backtrackContext.reverse();
          while (backtrackContext.length && isTashkeelArabicChar(backtrackContext[0].char)) {
            backtrackContext.shift();
          }
          if (backtrackContext.length < subtable.backtrackCoverage.length) return [];
          const backtrackParams = new ContextParams(backtrackContext, 0);
          let backtrackLookups = lookupCoverageList(
            subtable.backtrackCoverage,
            backtrackParams
          );
          const contextRulesMatch = inputLookups.length === subtable.inputCoverage.length && lookaheadLookups.length === subtable.lookaheadCoverage.length && backtrackLookups.length === subtable.backtrackCoverage.length;
          let substitutions = [];
          if (contextRulesMatch) {
            for (let i = 0; i < subtable.lookupRecords.length; i++) {
              const lookupRecord = subtable.lookupRecords[i];
              const lookupListIndex = lookupRecord.lookupListIndex;
              const lookupTable = this.getLookupByIndex(lookupListIndex);
              for (let s = 0; s < lookupTable.subtables.length; s++) {
                let subtable2 = lookupTable.subtables[s];
                let lookup;
                let substitutionType = this.getSubstitutionType(lookupTable, subtable2);
                if (substitutionType === "71") {
                  substitutionType = this.getSubstitutionType(subtable2, subtable2.extension);
                  lookup = this.getLookupMethod(subtable2, subtable2.extension);
                  subtable2 = subtable2.extension;
                } else {
                  lookup = this.getLookupMethod(lookupTable, subtable2);
                }
                if (substitutionType === "12") {
                  const glyphIndex = contextParams.get(lookupRecord.sequenceIndex);
                  const substitution = lookup(glyphIndex);
                  if (substitution) substitutions.push(substitution);
                } else if (substitutionType === "21") {
                  const glyphIndex = contextParams.get(lookupRecord.sequenceIndex);
                  const substitution = lookup(glyphIndex);
                  if (substitution) substitutions.push(substitution);
                } else {
                  throw new Error(`Substitution type ${substitutionType} is not supported in chaining substitution`);
                }
              }
            }
          }
          return substitutions;
        }
        function ligatureSubstitutionFormat1(contextParams, subtable) {
          let glyphIndex = contextParams.current;
          let ligSetIndex = lookupCoverage(glyphIndex, subtable.coverage);
          if (ligSetIndex === -1) return null;
          let ligature;
          let ligatureSet = subtable.ligatureSets[ligSetIndex];
          for (let s = 0; s < ligatureSet.length; s++) {
            ligature = ligatureSet[s];
            for (let l = 0; l < ligature.components.length; l++) {
              const lookaheadItem = contextParams.lookahead[l];
              const component = ligature.components[l];
              if (lookaheadItem !== component) break;
              if (l === ligature.components.length - 1) return ligature;
            }
          }
          return null;
        }
        function contextSubstitutionFormat1(contextParams, subtable) {
          let glyphId = contextParams.current;
          let ligSetIndex = lookupCoverage(glyphId, subtable.coverage);
          if (ligSetIndex === -1)
            return null;
          for (const ruleSet of subtable.ruleSets) {
            for (const rule of ruleSet) {
              let matched = true;
              for (let i = 0; i < rule.input.length; i++) {
                if (contextParams.lookahead[i] !== rule.input[i]) {
                  matched = false;
                  break;
                }
              }
              if (matched) {
                let substitutions = [];
                substitutions.push(glyphId);
                for (let i = 0; i < rule.input.length; i++) {
                  substitutions.push(rule.input[i]);
                }
                const parser = (substitutions2, lookupRecord) => {
                  const { lookupListIndex, sequenceIndex } = lookupRecord;
                  const { subtables } = this.getLookupByIndex(lookupListIndex);
                  for (const subtable2 of subtables) {
                    let ligSetIndex2 = lookupCoverage(substitutions2[sequenceIndex], subtable2.coverage);
                    if (ligSetIndex2 !== -1) {
                      substitutions2[sequenceIndex] = subtable2.deltaGlyphId;
                    }
                  }
                };
                for (let i = 0; i < rule.lookupRecords.length; i++) {
                  const lookupRecord = rule.lookupRecords[i];
                  parser(substitutions, lookupRecord);
                }
                return substitutions;
              }
            }
          }
          return null;
        }
        function contextSubstitutionFormat3(contextParams, subtable) {
          if (contextParams.context.length < subtable.coverages.length) {
            return [];
          }
          for (let i = 0; i < subtable.coverages.length; i++) {
            let glyphIndex = contextParams.get(i);
            glyphIndex = Array.isArray(glyphIndex) ? glyphIndex[0] : glyphIndex;
            if (lookupCoverage(glyphIndex, subtable.coverages[i]) === -1) {
              return [];
            }
          }
          let substitutions = [];
          for (let i = 0; i < subtable.lookupRecords.length; i++) {
            const lookupRecord = subtable.lookupRecords[i];
            const lookupListIndex = lookupRecord.lookupListIndex;
            const lookupTable = this.getLookupByIndex(lookupListIndex);
            for (let s = 0; s < lookupTable.subtables.length; s++) {
              let subtable2 = lookupTable.subtables[s];
              let lookup;
              let substitutionType = this.getSubstitutionType(lookupTable, subtable2);
              if (substitutionType === "71") {
                substitutionType = this.getSubstitutionType(subtable2, subtable2.extension);
                lookup = this.getLookupMethod(subtable2, subtable2.extension);
                subtable2 = subtable2.extension;
              } else {
                lookup = this.getLookupMethod(lookupTable, subtable2);
              }
              if (substitutionType === "12") {
                const glyphIndex = contextParams.get(lookupRecord.sequenceIndex);
                const substitution = lookup(glyphIndex);
                if (substitution) substitutions.push(substitution);
              } else if (substitutionType === "21") {
                const glyphIndex = contextParams.get(lookupRecord.sequenceIndex);
                const substitution = lookup(glyphIndex);
                if (substitution) substitutions.push(substitution);
              }
            }
          }
          return substitutions;
        }
        function decompositionSubstitutionFormat1(glyphIndex, subtable) {
          let substituteIndex = lookupCoverage(glyphIndex, subtable.coverage);
          if (substituteIndex === -1) return null;
          return subtable.sequences[substituteIndex];
        }
        FeatureQuery.prototype.getDefaultScriptFeaturesIndexes = function() {
          const scripts = this.font.tables.gsub.scripts;
          for (let s = 0; s < scripts.length; s++) {
            const script = scripts[s];
            if (script.tag === "DFLT") return script.script.defaultLangSys.featureIndexes;
          }
          return [];
        };
        FeatureQuery.prototype.getScriptFeaturesIndexes = function(scriptTag) {
          const tables = this.font.tables;
          if (!tables.gsub) return [];
          if (!scriptTag) return this.getDefaultScriptFeaturesIndexes();
          const scripts = this.font.tables.gsub.scripts;
          for (let i = 0; i < scripts.length; i++) {
            const script = scripts[i];
            if (script.tag === scriptTag && script.script.defaultLangSys) {
              return script.script.defaultLangSys.featureIndexes;
            } else {
              let langSysRecords = script.langSysRecords;
              if (langSysRecords) {
                for (let j = 0; j < langSysRecords.length; j++) {
                  const langSysRecord = langSysRecords[j];
                  if (langSysRecord.tag === scriptTag) {
                    let langSys = langSysRecord.langSys;
                    return langSys.featureIndexes;
                  }
                }
              }
            }
          }
          return this.getDefaultScriptFeaturesIndexes();
        };
        FeatureQuery.prototype.mapTagsToFeatures = function(features, scriptTag) {
          let tags = {};
          for (let i = 0; i < features.length; i++) {
            const tag = features[i].tag;
            const feature = features[i].feature;
            tags[tag] = feature;
          }
          this.features[scriptTag].tags = tags;
        };
        FeatureQuery.prototype.getScriptFeatures = function(scriptTag) {
          let features = this.features[scriptTag];
          if (Object.prototype.hasOwnProperty.call(this.features, scriptTag)) return features;
          const featuresIndexes = this.getScriptFeaturesIndexes(scriptTag);
          if (!featuresIndexes) return null;
          const gsub = this.font.tables.gsub;
          features = featuresIndexes.map((index) => gsub.features[index]);
          this.features[scriptTag] = features;
          this.mapTagsToFeatures(features, scriptTag);
          return features;
        };
        FeatureQuery.prototype.getSubstitutionType = function(lookupTable, subtable) {
          const lookupType = lookupTable.lookupType.toString();
          const substFormat = subtable.substFormat.toString();
          return lookupType + substFormat;
        };
        FeatureQuery.prototype.getLookupMethod = function(lookupTable, subtable) {
          let substitutionType = this.getSubstitutionType(lookupTable, subtable);
          switch (substitutionType) {
            case "11":
              return (glyphIndex) => singleSubstitutionFormat1.apply(
                this,
                [glyphIndex, subtable]
              );
            case "12":
              return (glyphIndex) => singleSubstitutionFormat2.apply(
                this,
                [glyphIndex, subtable]
              );
            case "63":
              return (contextParams) => chainingSubstitutionFormat3.apply(
                this,
                [contextParams, subtable]
              );
            case "41":
              return (contextParams) => ligatureSubstitutionFormat1.apply(
                this,
                [contextParams, subtable]
              );
            case "21":
              return (glyphIndex) => decompositionSubstitutionFormat1.apply(
                this,
                [glyphIndex, subtable]
              );
            case "51":
              return (contextParams) => contextSubstitutionFormat1.apply(
                this,
                [contextParams, subtable]
              );
            case "53":
              return (contextParams) => contextSubstitutionFormat3.apply(
                this,
                [contextParams, subtable]
              );
            default:
              throw new Error(
                `substitutionType : ${substitutionType} lookupType: ${lookupTable.lookupType} - substFormat: ${subtable.substFormat} is not yet supported`
              );
          }
        };
        FeatureQuery.prototype.lookupFeature = function(query) {
          let contextParams = query.contextParams;
          let currentIndex = contextParams.index;
          const feature = this.getFeature({
            tag: query.tag,
            script: query.script
          });
          if (!feature) return new Error(
            `font '${(this.font.names.unicode || this.font.names.windows || this.font.names.macintosh).fullName.en}' doesn't support feature '${query.tag}' for script '${query.script}'.`
          );
          const lookups = this.getFeatureLookups(feature);
          const substitutions = [].concat(contextParams.context);
          for (let l = 0; l < lookups.length; l++) {
            const lookupTable = lookups[l];
            const subtables = this.getLookupSubtables(lookupTable);
            for (let s = 0; s < subtables.length; s++) {
              let subtable = subtables[s];
              let substType = this.getSubstitutionType(lookupTable, subtable);
              let lookup;
              if (substType === "71") {
                substType = this.getSubstitutionType(subtable, subtable.extension);
                lookup = this.getLookupMethod(subtable, subtable.extension);
                subtable = subtable.extension;
              } else {
                lookup = this.getLookupMethod(lookupTable, subtable);
              }
              let substitution;
              switch (substType) {
                case "11":
                  substitution = lookup(contextParams.current);
                  if (substitution) {
                    substitutions.splice(currentIndex, 1, new SubstitutionAction({
                      id: 11,
                      tag: query.tag,
                      substitution
                    }));
                  }
                  break;
                case "12":
                  substitution = lookup(contextParams.current);
                  if (substitution) {
                    substitutions.splice(currentIndex, 1, new SubstitutionAction({
                      id: 12,
                      tag: query.tag,
                      substitution
                    }));
                  }
                  break;
                case "63":
                  substitution = lookup(contextParams);
                  if (Array.isArray(substitution) && substitution.length) {
                    substitutions.splice(currentIndex, 1, new SubstitutionAction({
                      id: 63,
                      tag: query.tag,
                      substitution
                    }));
                  }
                  break;
                case "41":
                  substitution = lookup(contextParams);
                  if (substitution) {
                    substitutions.splice(currentIndex, 1, new SubstitutionAction({
                      id: 41,
                      tag: query.tag,
                      substitution
                    }));
                  }
                  break;
                case "21":
                  substitution = lookup(contextParams.current);
                  if (substitution) {
                    substitutions.splice(currentIndex, 1, new SubstitutionAction({
                      id: 21,
                      tag: query.tag,
                      substitution
                    }));
                  }
                  break;
                case "51":
                case "53":
                  substitution = lookup(contextParams);
                  if (Array.isArray(substitution) && substitution.length) {
                    substitutions.splice(currentIndex, 1, new SubstitutionAction({
                      id: parseInt(substType),
                      tag: query.tag,
                      substitution
                    }));
                  }
                  break;
              }
              contextParams = new ContextParams(substitutions, currentIndex);
              if (Array.isArray(substitution) && !substitution.length) continue;
              substitution = null;
            }
          }
          return substitutions.length ? substitutions : null;
        };
        FeatureQuery.prototype.supports = function(query) {
          if (!query.script) return false;
          this.getScriptFeatures(query.script);
          const supportedScript = Object.prototype.hasOwnProperty.call(this.features, query.script);
          if (!query.tag) return supportedScript;
          const supportedFeature = this.features[query.script].some((feature) => feature.tag === query.tag);
          return supportedScript && supportedFeature;
        };
        FeatureQuery.prototype.getLookupSubtables = function(lookupTable) {
          return lookupTable.subtables || null;
        };
        FeatureQuery.prototype.getLookupByIndex = function(index) {
          const lookups = this.font.tables.gsub.lookups;
          return lookups[index] || null;
        };
        FeatureQuery.prototype.getFeatureLookups = function(feature) {
          return feature.lookupListIndexes.map(this.getLookupByIndex.bind(this));
        };
        FeatureQuery.prototype.getFeature = function getFeature(query) {
          if (!this.font) return { FAIL: "No font was found" };
          if (!Object.prototype.hasOwnProperty.call(this.features, query.script)) {
            this.getScriptFeatures(query.script);
          }
          const scriptFeatures = this.features[query.script];
          if (!scriptFeatures) return { FAIL: `No feature for script ${query.script}` };
          if (!scriptFeatures.tags[query.tag]) return null;
          return this.features[query.script].tags[query.tag];
        };
        var featureQuery_default = FeatureQuery;
        function arabicWordStartCheck(contextParams) {
          const char = contextParams.current;
          const prevChar = contextParams.get(-1);
          return (
            // ? arabic first char
            prevChar === null && isArabicChar(char) || // ? arabic char preceded with a non arabic char
            !isArabicChar(prevChar) && isArabicChar(char)
          );
        }
        function arabicWordEndCheck(contextParams) {
          const nextChar = contextParams.get(1);
          return (
            // ? last arabic char
            nextChar === null || // ? next char is not arabic
            !isArabicChar(nextChar)
          );
        }
        var arabicWord_default = {
          startCheck: arabicWordStartCheck,
          endCheck: arabicWordEndCheck
        };
        function arabicSentenceStartCheck(contextParams) {
          const char = contextParams.current;
          const prevChar = contextParams.get(-1);
          return (
            // ? an arabic char preceded with a non arabic char
            (isArabicChar(char) || isTashkeelArabicChar(char)) && !isArabicChar(prevChar)
          );
        }
        function arabicSentenceEndCheck(contextParams) {
          const nextChar = contextParams.get(1);
          switch (true) {
            case nextChar === null:
              return true;
            case (!isArabicChar(nextChar) && !isTashkeelArabicChar(nextChar)): {
              const nextIsWhitespace = isWhiteSpace(nextChar);
              if (!nextIsWhitespace) return true;
              if (nextIsWhitespace) {
                let arabicCharAhead = false;
                arabicCharAhead = contextParams.lookahead.some(
                  (c) => isArabicChar(c) || isTashkeelArabicChar(c)
                );
                if (!arabicCharAhead) return true;
              }
              break;
            }
            default:
              return false;
          }
        }
        var arabicSentence_default = {
          startCheck: arabicSentenceStartCheck,
          endCheck: arabicSentenceEndCheck
        };
        function singleSubstitutionFormat12(action, tokens, index) {
          tokens[index].setState(action.tag, action.substitution);
        }
        function singleSubstitutionFormat22(action, tokens, index) {
          tokens[index].setState(action.tag, action.substitution);
        }
        function chainingSubstitutionFormat32(action, tokens, index) {
          for (let i = 0; i < action.substitution.length; i++) {
            const subst = action.substitution[i];
            const token = tokens[index + i];
            if (Array.isArray(subst)) {
              if (subst.length) {
                token.setState(action.tag, subst[0]);
              } else {
                token.setState("deleted", true);
              }
              continue;
            }
            token.setState(action.tag, subst);
          }
        }
        function ligatureSubstitutionFormat12(action, tokens, index) {
          let token = tokens[index];
          token.setState(action.tag, action.substitution.ligGlyph);
          const compsCount = action.substitution.components.length;
          for (let i = 0; i < compsCount; i++) {
            token = tokens[index + i + 1];
            token.setState("deleted", true);
          }
        }
        var SUBSTITUTIONS = {
          11: singleSubstitutionFormat12,
          12: singleSubstitutionFormat22,
          63: chainingSubstitutionFormat32,
          41: ligatureSubstitutionFormat12,
          51: chainingSubstitutionFormat32,
          53: chainingSubstitutionFormat32
        };
        function applySubstitution(action, tokens, index) {
          if (action instanceof SubstitutionAction && SUBSTITUTIONS[action.id]) {
            SUBSTITUTIONS[action.id](action, tokens, index);
          }
        }
        var applySubstitution_default = applySubstitution;
        function willConnectPrev(charContextParams) {
          let backtrack = [].concat(charContextParams.backtrack);
          for (let i = backtrack.length - 1; i >= 0; i--) {
            const prevChar = backtrack[i];
            const isolated = isIsolatedArabicChar(prevChar);
            const tashkeel = isTashkeelArabicChar(prevChar);
            if (!isolated && !tashkeel) return true;
            if (isolated) return false;
          }
          return false;
        }
        function willConnectNext(charContextParams) {
          if (isIsolatedArabicChar(charContextParams.current)) return false;
          for (let i = 0; i < charContextParams.lookahead.length; i++) {
            const nextChar = charContextParams.lookahead[i];
            const tashkeel = isTashkeelArabicChar(nextChar);
            if (!tashkeel) return true;
          }
          return false;
        }
        function arabicPresentationForms(range) {
          const script = "arab";
          const tags = this.featuresTags[script];
          const tokens = this.tokenizer.getRangeTokens(range);
          if (tokens.length === 1) return;
          let contextParams = new ContextParams(
            tokens.map(
              (token) => token.getState("glyphIndex")
            ),
            0
          );
          const charContextParams = new ContextParams(
            tokens.map(
              (token) => token.char
            ),
            0
          );
          for (let i = 0; i < tokens.length; i++) {
            const token = tokens[i];
            if (isTashkeelArabicChar(token.char)) continue;
            contextParams.setCurrentIndex(i);
            charContextParams.setCurrentIndex(i);
            let CONNECT = 0;
            if (willConnectPrev(charContextParams)) CONNECT |= 1;
            if (willConnectNext(charContextParams)) CONNECT |= 2;
            let tag;
            switch (CONNECT) {
              case 1:
                tag = "fina";
                break;
              case 2:
                tag = "init";
                break;
              case 3:
                tag = "medi";
                break;
            }
            if (tags.indexOf(tag) === -1) continue;
            let substitutions = this.query.lookupFeature({
              tag,
              script,
              contextParams
            });
            if (substitutions instanceof Error) {
              console.info(substitutions.message);
              continue;
            }
            for (let j = 0; j < substitutions.length; j++) {
              const action = substitutions[j];
              if (action instanceof SubstitutionAction) {
                applySubstitution_default(action, tokens, j);
                contextParams.context[j] = action.substitution;
              }
            }
          }
        }
        var arabicPresentationForms_default = arabicPresentationForms;
        function getContextParams(tokens, index) {
          const context = tokens.map((token) => token.activeState.value);
          return new ContextParams(context, index || 0);
        }
        function arabicRequiredLigatures(range) {
          const script = "arab";
          let tokens = this.tokenizer.getRangeTokens(range);
          let contextParams = getContextParams(tokens);
          for (let index = 0; index < contextParams.context.length; index++) {
            contextParams.setCurrentIndex(index);
            let substitutions = this.query.lookupFeature({
              tag: "rlig",
              script,
              contextParams
            });
            if (substitutions.length) {
              for (let i = 0; i < substitutions.length; i++) {
                const action = substitutions[i];
                applySubstitution_default(action, tokens, index);
              }
              contextParams = getContextParams(tokens);
            }
          }
        }
        var arabicRequiredLigatures_default = arabicRequiredLigatures;
        function ccmpReplacementStartCheck(contextParams) {
          return contextParams.index === 0 && contextParams.context.length > 1;
        }
        function ccmpReplacementEndCheck(contextParams) {
          return contextParams.index === contextParams.context.length - 1;
        }
        var ccmpReplacement_default = {
          startCheck: ccmpReplacementStartCheck,
          endCheck: ccmpReplacementEndCheck
        };
        function getContextParams2(tokens, index) {
          const context = tokens.map((token) => token.activeState.value);
          return new ContextParams(context, index || 0);
        }
        function ccmpReplacementLigatures(range) {
          const script = "delf";
          const tag = "ccmp";
          let tokens = this.tokenizer.getRangeTokens(range);
          let contextParams = getContextParams2(tokens);
          for (let index = 0; index < contextParams.context.length; index++) {
            if (!this.query.getFeature({ tag, script, contextParams })) {
              continue;
            }
            contextParams.setCurrentIndex(index);
            let substitutions = this.query.lookupFeature({
              tag,
              script,
              contextParams
            });
            if (substitutions.length) {
              for (let i = 0; i < substitutions.length; i++) {
                const action = substitutions[i];
                applySubstitution_default(action, tokens, index);
              }
              contextParams = getContextParams2(tokens);
            }
          }
        }
        var ccmpReplacementLigatures_default = ccmpReplacementLigatures;
        function latinWordStartCheck(contextParams) {
          const char = contextParams.current;
          const prevChar = contextParams.get(-1);
          return (
            // ? latin first char
            prevChar === null && isLatinChar(char) || // ? latin char preceded with a non latin char
            !isLatinChar(prevChar) && isLatinChar(char)
          );
        }
        function latinWordEndCheck(contextParams) {
          const nextChar = contextParams.get(1);
          return (
            // ? last latin char
            nextChar === null || // ? next char is not latin
            !isLatinChar(nextChar)
          );
        }
        var latinWord_default = {
          startCheck: latinWordStartCheck,
          endCheck: latinWordEndCheck
        };
        function getContextParams3(tokens, index) {
          const context = tokens.map((token) => token.activeState.value);
          return new ContextParams(context, index || 0);
        }
        function latinLigature(range) {
          const script = "latn";
          let tokens = this.tokenizer.getRangeTokens(range);
          let contextParams = getContextParams3(tokens);
          for (let index = 0; index < contextParams.context.length; index++) {
            contextParams.setCurrentIndex(index);
            let substitutions = this.query.lookupFeature({
              tag: "liga",
              script,
              contextParams
            });
            if (substitutions.length) {
              for (let i = 0; i < substitutions.length; i++) {
                const action = substitutions[i];
                applySubstitution_default(action, tokens, index);
              }
              contextParams = getContextParams3(tokens);
            }
          }
        }
        var latinLigatures_default = latinLigature;
        function thaiWordStartCheck(contextParams) {
          const char = contextParams.current;
          const prevChar = contextParams.get(-1);
          return (
            // ? thai first char
            prevChar === null && isThaiChar(char) || // ? thai char preceded with a non thai char
            !isThaiChar(prevChar) && isThaiChar(char)
          );
        }
        function thaiWordEndCheck(contextParams) {
          const nextChar = contextParams.get(1);
          return (
            // ? last thai char
            nextChar === null || // ? next char is not thai
            !isThaiChar(nextChar)
          );
        }
        var thaiWord_default = {
          startCheck: thaiWordStartCheck,
          endCheck: thaiWordEndCheck
        };
        function getContextParams4(tokens, index) {
          const context = tokens.map((token) => token.activeState.value);
          return new ContextParams(context, index || 0);
        }
        function thaiGlyphComposition(range) {
          const script = "thai";
          let tokens = this.tokenizer.getRangeTokens(range);
          let contextParams = getContextParams4(tokens, 0);
          for (let index = 0; index < contextParams.context.length; index++) {
            contextParams.setCurrentIndex(index);
            let substitutions = this.query.lookupFeature({
              tag: "ccmp",
              script,
              contextParams
            });
            if (substitutions.length) {
              for (let i = 0; i < substitutions.length; i++) {
                const action = substitutions[i];
                applySubstitution_default(action, tokens, index);
              }
              contextParams = getContextParams4(tokens, index);
            }
          }
        }
        var thaiGlyphComposition_default = thaiGlyphComposition;
        function getContextParams5(tokens, index) {
          const context = tokens.map((token) => token.activeState.value);
          return new ContextParams(context, index || 0);
        }
        function thaiLigatures(range) {
          const script = "thai";
          let tokens = this.tokenizer.getRangeTokens(range);
          let contextParams = getContextParams5(tokens, 0);
          for (let index = 0; index < contextParams.context.length; index++) {
            contextParams.setCurrentIndex(index);
            let substitutions = this.query.lookupFeature({
              tag: "liga",
              script,
              contextParams
            });
            if (substitutions.length) {
              for (let i = 0; i < substitutions.length; i++) {
                const action = substitutions[i];
                applySubstitution_default(action, tokens, index);
              }
              contextParams = getContextParams5(tokens, index);
            }
          }
        }
        var thaiLigatures_default = thaiLigatures;
        function getContextParams6(tokens, index) {
          const context = tokens.map((token) => token.activeState.value);
          return new ContextParams(context, index || 0);
        }
        function thaiRequiredLigatures(range) {
          const script = "thai";
          let tokens = this.tokenizer.getRangeTokens(range);
          let contextParams = getContextParams6(tokens, 0);
          for (let index = 0; index < contextParams.context.length; index++) {
            contextParams.setCurrentIndex(index);
            let substitutions = this.query.lookupFeature({
              tag: "rlig",
              script,
              contextParams
            });
            if (substitutions.length) {
              for (let i = 0; i < substitutions.length; i++) {
                const action = substitutions[i];
                applySubstitution_default(action, tokens, index);
              }
              contextParams = getContextParams6(tokens, index);
            }
          }
        }
        var thaiRequiredLigatures_default = thaiRequiredLigatures;
        function isVariationSequenceSelector(char) {
          if (char === null) return false;
          const charCode = char.codePointAt(0);
          return (
            // Mongolian Variation Selectors
            charCode >= 6155 && charCode <= 6157 || // Generic Variation Selectors
            charCode >= 65024 && charCode <= 65039 || // Ideographic Variation Sequences
            charCode >= 917760 && charCode <= 917999
          );
        }
        function unicodeVariationSequenceStartCheck(contextParams) {
          const char = contextParams.current;
          const nextChar = contextParams.get(1);
          return nextChar === null && isVariationSequenceSelector(char) || isVariationSequenceSelector(nextChar);
        }
        function unicodeVariationSequenceEndCheck(contextParams) {
          const nextChar = contextParams.get(1);
          return nextChar === null || !isVariationSequenceSelector(nextChar);
        }
        var variationSequenceCheck_default = {
          startCheck: unicodeVariationSequenceStartCheck,
          endCheck: unicodeVariationSequenceEndCheck
        };
        function unicodeVariationSequence(range) {
          const font = this.query.font;
          const tokens = this.tokenizer.getRangeTokens(range);
          tokens[1].setState("deleted", true);
          if (font.tables.cmap && font.tables.cmap.varSelectorList) {
            const baseCodePoint = tokens[0].char.codePointAt(0);
            const vsCodePoint = tokens[1].char.codePointAt(0);
            const selectorLookup = font.tables.cmap.varSelectorList[vsCodePoint];
            if (selectorLookup !== void 0) {
              if (selectorLookup.nonDefaultUVS) {
                const mappings = selectorLookup.nonDefaultUVS.uvsMappings;
                if (mappings[baseCodePoint]) {
                  const replacementGlyphId = mappings[baseCodePoint].glyphID;
                  if (font.glyphs.glyphs[replacementGlyphId] !== void 0) {
                    tokens[0].setState("glyphIndex", replacementGlyphId);
                  }
                }
              }
            }
          }
        }
        var variationSequences_default = unicodeVariationSequence;
        function Bidi(baseDir) {
          this.baseDir = baseDir || "ltr";
          this.tokenizer = new tokenizer_default();
          this.featuresTags = {};
        }
        Bidi.prototype.setText = function(text) {
          this.text = text;
        };
        Bidi.prototype.contextChecks = {
          ccmpReplacementCheck: ccmpReplacement_default,
          latinWordCheck: latinWord_default,
          arabicWordCheck: arabicWord_default,
          arabicSentenceCheck: arabicSentence_default,
          thaiWordCheck: thaiWord_default,
          unicodeVariationSequenceCheck: variationSequenceCheck_default
        };
        function registerContextChecker(checkId) {
          const check = this.contextChecks[`${checkId}Check`];
          return this.tokenizer.registerContextChecker(
            checkId,
            check.startCheck,
            check.endCheck
          );
        }
        function tokenizeText() {
          registerContextChecker.call(this, "ccmpReplacement");
          registerContextChecker.call(this, "latinWord");
          registerContextChecker.call(this, "arabicWord");
          registerContextChecker.call(this, "arabicSentence");
          registerContextChecker.call(this, "thaiWord");
          registerContextChecker.call(this, "unicodeVariationSequence");
          return this.tokenizer.tokenize(this.text);
        }
        function reverseArabicSentences() {
          const ranges = this.tokenizer.getContextRanges("arabicSentence");
          for (let i = 0; i < ranges.length; i++) {
            const range = ranges[i];
            let rangeTokens = this.tokenizer.getRangeTokens(range);
            this.tokenizer.replaceRange(
              range.startIndex,
              range.endOffset,
              rangeTokens.reverse()
            );
          }
        }
        Bidi.prototype.registerFeatures = function(script, tags) {
          const supportedTags = tags.filter(
            (tag) => this.query.supports({ script, tag })
          );
          if (!Object.prototype.hasOwnProperty.call(this.featuresTags, script)) {
            this.featuresTags[script] = supportedTags;
          } else {
            this.featuresTags[script] = this.featuresTags[script].concat(supportedTags);
          }
        };
        Bidi.prototype.applyFeatures = function(font, features) {
          if (!font) throw new Error(
            "No valid font was provided to apply features"
          );
          if (!this.query) this.query = new featureQuery_default(font);
          for (let f = 0; f < features.length; f++) {
            const feature = features[f];
            if (!this.query.supports({ script: feature.script })) continue;
            this.registerFeatures(feature.script, feature.tags);
          }
        };
        Bidi.prototype.registerModifier = function(modifierId, condition, modifier) {
          this.tokenizer.registerModifier(modifierId, condition, modifier);
        };
        function checkGlyphIndexStatus() {
          if (this.tokenizer.registeredModifiers.indexOf("glyphIndex") === -1) {
            throw new Error(
              "glyphIndex modifier is required to apply arabic presentation features."
            );
          }
        }
        function applyArabicPresentationForms() {
          const script = "arab";
          if (!Object.prototype.hasOwnProperty.call(this.featuresTags, script)) return;
          checkGlyphIndexStatus.call(this);
          const ranges = this.tokenizer.getContextRanges("arabicWord");
          for (let i = 0; i < ranges.length; i++) {
            const range = ranges[i];
            arabicPresentationForms_default.call(this, range);
          }
        }
        function applyCcmpReplacement() {
          checkGlyphIndexStatus.call(this);
          const ranges = this.tokenizer.getContextRanges("ccmpReplacement");
          for (let i = 0; i < ranges.length; i++) {
            const range = ranges[i];
            ccmpReplacementLigatures_default.call(this, range);
          }
        }
        function applyArabicRequireLigatures() {
          if (!this.hasFeatureEnabled("arab", "rlig")) return;
          checkGlyphIndexStatus.call(this);
          const ranges = this.tokenizer.getContextRanges("arabicWord");
          for (let i = 0; i < ranges.length; i++) {
            const range = ranges[i];
            arabicRequiredLigatures_default.call(this, range);
          }
        }
        function applyLatinLigatures() {
          if (!this.hasFeatureEnabled("latn", "liga")) return;
          checkGlyphIndexStatus.call(this);
          const ranges = this.tokenizer.getContextRanges("latinWord");
          for (let i = 0; i < ranges.length; i++) {
            const range = ranges[i];
            latinLigatures_default.call(this, range);
          }
        }
        function applyUnicodeVariationSequences() {
          const ranges = this.tokenizer.getContextRanges("unicodeVariationSequence");
          for (let i = 0; i < ranges.length; i++) {
            const range = ranges[i];
            variationSequences_default.call(this, range);
          }
        }
        function applyThaiFeatures() {
          checkGlyphIndexStatus.call(this);
          const ranges = this.tokenizer.getContextRanges("thaiWord");
          for (let i = 0; i < ranges.length; i++) {
            const range = ranges[i];
            if (this.hasFeatureEnabled("thai", "liga")) thaiLigatures_default.call(this, range);
            if (this.hasFeatureEnabled("thai", "rlig")) thaiRequiredLigatures_default.call(this, range);
            if (this.hasFeatureEnabled("thai", "ccmp")) thaiGlyphComposition_default.call(this, range);
          }
        }
        Bidi.prototype.checkContextReady = function(contextId) {
          return !!this.tokenizer.getContext(contextId);
        };
        Bidi.prototype.applyFeaturesToContexts = function() {
          if (this.checkContextReady("ccmpReplacement")) {
            applyCcmpReplacement.call(this);
          }
          if (this.checkContextReady("arabicWord")) {
            applyArabicPresentationForms.call(this);
            applyArabicRequireLigatures.call(this);
          }
          if (this.checkContextReady("latinWord")) {
            applyLatinLigatures.call(this);
          }
          if (this.checkContextReady("arabicSentence")) {
            reverseArabicSentences.call(this);
          }
          if (this.checkContextReady("thaiWord")) {
            applyThaiFeatures.call(this);
          }
          if (this.checkContextReady("unicodeVariationSequence")) {
            applyUnicodeVariationSequences.call(this);
          }
        };
        Bidi.prototype.hasFeatureEnabled = function(script, tag) {
          return (this.featuresTags[script] || []).indexOf(tag) !== -1;
        };
        Bidi.prototype.processText = function(text) {
          if (!this.text || this.text !== text) {
            this.setText(text);
            tokenizeText.call(this);
            this.applyFeaturesToContexts();
          }
        };
        Bidi.prototype.getBidiText = function(text) {
          this.processText(text);
          return this.tokenizer.getText();
        };
        Bidi.prototype.getTextGlyphs = function(text) {
          this.processText(text);
          let indexes = [];
          for (let i = 0; i < this.tokenizer.tokens.length; i++) {
            const token = this.tokenizer.tokens[i];
            if (token.state.deleted) continue;
            const index = token.activeState.value;
            indexes.push(Array.isArray(index) ? index[0] : index);
          }
          return indexes;
        };
        var bidi_default = Bidi;
        function createDefaultNamesInfo(options) {
          return {
            fontFamily: { en: options.familyName || " " },
            fontSubfamily: { en: options.styleName || " " },
            fullName: { en: options.fullName || options.familyName + " " + options.styleName },
            // postScriptName may not contain any whitespace
            postScriptName: { en: options.postScriptName || (options.familyName + options.styleName).replace(/\s/g, "") },
            designer: { en: options.designer || " " },
            designerURL: { en: options.designerURL || " " },
            manufacturer: { en: options.manufacturer || " " },
            manufacturerURL: { en: options.manufacturerURL || " " },
            license: { en: options.license || " " },
            licenseURL: { en: options.licenseURL || " " },
            version: { en: options.version || "Version 0.1" },
            description: { en: options.description || " " },
            copyright: { en: options.copyright || " " },
            trademark: { en: options.trademark || " " }
          };
        }
        function Font(options) {
          options = options || {};
          options.tables = options.tables || {};
          if (!options.empty) {
            if (!options.familyName) throw new Error("When creating a new Font object, familyName is required.");
            if (!options.styleName) throw new Error("When creating a new Font object, styleName is required.");
            if (!options.unitsPerEm) throw new Error("When creating a new Font object, unitsPerEm is required.");
            if (!options.ascender) throw new Error("When creating a new Font object, ascender is required.");
            if (options.descender > 0) throw new Error("When creating a new Font object, negative descender value is required.");
            this.names = {};
            this.names.unicode = createDefaultNamesInfo(options);
            this.names.macintosh = createDefaultNamesInfo(options);
            this.names.windows = createDefaultNamesInfo(options);
            this.unitsPerEm = options.unitsPerEm || 1e3;
            this.ascender = options.ascender;
            this.descender = options.descender;
            this.createdTimestamp = options.createdTimestamp;
            this.italicAngle = options.italicAngle || 0;
            this.weightClass = options.weightClass || 0;
            let selection = 0;
            if (options.fsSelection) {
              selection = options.fsSelection;
            } else {
              if (this.italicAngle < 0) {
                selection |= this.fsSelectionValues.ITALIC;
              } else if (this.italicAngle > 0) {
                selection |= this.fsSelectionValues.OBLIQUE;
              }
              if (this.weightClass >= 600) {
                selection |= this.fsSelectionValues.BOLD;
              }
              if (selection === 0) {
                selection = this.fsSelectionValues.REGULAR;
              }
            }
            if (!options.panose || !Array.isArray(options.panose)) {
              options.panose = [0, 0, 0, 0, 0, 0, 0, 0, 0];
            }
            this.tables = Object.assign(options.tables, {
              os2: Object.assign({
                usWeightClass: options.weightClass || this.usWeightClasses.MEDIUM,
                usWidthClass: options.widthClass || this.usWidthClasses.MEDIUM,
                bFamilyType: options.panose[0] || 0,
                bSerifStyle: options.panose[1] || 0,
                bWeight: options.panose[2] || 0,
                bProportion: options.panose[3] || 0,
                bContrast: options.panose[4] || 0,
                bStrokeVariation: options.panose[5] || 0,
                bArmStyle: options.panose[6] || 0,
                bLetterform: options.panose[7] || 0,
                bMidline: options.panose[8] || 0,
                bXHeight: options.panose[9] || 0,
                fsSelection: selection
              }, options.tables.os2)
            });
          }
          this.supported = true;
          this.glyphs = new glyphset_default.GlyphSet(this, options.glyphs || []);
          this.encoding = new DefaultEncoding(this);
          this.position = new position_default(this);
          this.substitution = new substitution_default(this);
          this.tables = this.tables || {};
          this.tables = new Proxy(this.tables, {
            set: (tables, tableName, tableData) => {
              tables[tableName] = tableData;
              if (tables.fvar && (tables.gvar || tables.cff2) && !this.variation) {
                this.variation = new VariationManager(this);
              }
              return true;
            }
          });
          this.palettes = new PaletteManager(this);
          this.layers = new LayerManager(this);
          this.svgImages = new SVGImageManager(this);
          this._push = null;
          this._hmtxTableData = {};
          Object.defineProperty(this, "hinting", {
            get: function() {
              if (this._hinting) return this._hinting;
              if (this.outlinesFormat === "truetype") {
                return this._hinting = new hintingtt_default(this);
              }
              return null;
            }
          });
        }
        Font.prototype.hasChar = function(c) {
          return this.encoding.charToGlyphIndex(c) > 0;
        };
        Font.prototype.charToGlyphIndex = function(s) {
          return this.encoding.charToGlyphIndex(s);
        };
        Font.prototype.charToGlyph = function(c) {
          const glyphIndex = this.charToGlyphIndex(c);
          let glyph = this.glyphs.get(glyphIndex);
          if (!glyph) {
            glyph = this.glyphs.get(0);
          }
          return glyph;
        };
        Font.prototype.updateFeatures = function(options) {
          return this.defaultRenderOptions.features.map((feature) => {
            if (feature.script === "latn") {
              return {
                script: "latn",
                tags: feature.tags.filter((tag) => options[tag])
              };
            } else {
              return feature;
            }
          });
        };
        Font.prototype.stringToGlyphIndexes = function(s, options) {
          const bidi = new bidi_default();
          const charToGlyphIndexMod = (token) => this.charToGlyphIndex(token.char);
          bidi.registerModifier("glyphIndex", null, charToGlyphIndexMod);
          let features = options ? this.updateFeatures(options.features) : this.defaultRenderOptions.features;
          bidi.applyFeatures(this, features);
          return bidi.getTextGlyphs(s);
        };
        Font.prototype.stringToGlyphs = function(s, options) {
          const indexes = this.stringToGlyphIndexes(s, options);
          let length = indexes.length;
          const glyphs = new Array(length);
          const notdef = this.glyphs.get(0);
          for (let i = 0; i < length; i += 1) {
            glyphs[i] = this.glyphs.get(indexes[i]) || notdef;
          }
          return glyphs;
        };
        Font.prototype.nameToGlyphIndex = function(name) {
          return this.glyphNames.nameToGlyphIndex(name);
        };
        Font.prototype.nameToGlyph = function(name) {
          const glyphIndex = this.nameToGlyphIndex(name);
          let glyph = this.glyphs.get(glyphIndex);
          if (!glyph) {
            glyph = this.glyphs.get(0);
          }
          return glyph;
        };
        Font.prototype.glyphIndexToName = function(gid) {
          if (!this.glyphNames.glyphIndexToName) {
            return "";
          }
          return this.glyphNames.glyphIndexToName(gid);
        };
        Font.prototype.getKerningValue = function(leftGlyph, rightGlyph) {
          leftGlyph = leftGlyph.index || leftGlyph;
          rightGlyph = rightGlyph.index || rightGlyph;
          const gposKerning = this.position.defaultKerningTables;
          if (gposKerning) {
            return this.position.getKerningValue(gposKerning, leftGlyph, rightGlyph);
          }
          return this.kerningPairs[leftGlyph + "," + rightGlyph] || 0;
        };
        Font.prototype.defaultRenderOptions = {
          kerning: true,
          features: [
            /**
             * these 4 features are required to render Arabic text properly
             * and shouldn't be turned off when rendering arabic text.
             */
            { script: "arab", tags: ["init", "medi", "fina", "rlig"] },
            { script: "latn", tags: ["liga", "rlig"] },
            { script: "thai", tags: ["liga", "rlig", "ccmp"] }
          ],
          hinting: false,
          usePalette: 0,
          drawLayers: true,
          drawSVG: true
        };
        Font.prototype.forEachGlyph = function(text, x, y, fontSize, options, callback) {
          x = x !== void 0 ? x : 0;
          y = y !== void 0 ? y : 0;
          fontSize = fontSize !== void 0 ? fontSize : 72;
          options = Object.assign({}, this.defaultRenderOptions, options);
          const fontScale = 1 / this.unitsPerEm * fontSize;
          const glyphs = this.stringToGlyphs(text, options);
          let kerningLookups;
          if (options.kerning) {
            const script = options.script || this.position.getDefaultScriptName();
            kerningLookups = this.position.getKerningTables(script, options.language);
          }
          for (let i = 0; i < glyphs.length; i += 1) {
            const glyph = glyphs[i];
            callback.call(this, glyph, x, y, fontSize, options);
            if (glyph.advanceWidth) {
              x += glyph.advanceWidth * fontScale;
            }
            if (options.kerning && i < glyphs.length - 1) {
              const kerningValue = kerningLookups ? this.position.getKerningValue(kerningLookups, glyph.index, glyphs[i + 1].index) : this.getKerningValue(glyph, glyphs[i + 1]);
              x += kerningValue * fontScale;
            }
            if (options.letterSpacing) {
              x += options.letterSpacing * fontSize;
            } else if (options.tracking) {
              x += options.tracking / 1e3 * fontSize;
            }
          }
          return x;
        };
        Font.prototype.getPath = function(text, x, y, fontSize, options) {
          options = Object.assign({}, this.defaultRenderOptions, options);
          const fullPath = new path_default();
          fullPath._layers = [];
          applyPaintType(this, fullPath, fontSize);
          if (fullPath.stroke) {
            const scale = 1 / (fullPath.unitsPerEm || 1e3) * fontSize;
            fullPath.strokeWidth *= scale;
          }
          this.forEachGlyph(text, x, y, fontSize, options, (glyph, gX, gY, gFontSize) => {
            const glyphPath = glyph.getPath(gX, gY, gFontSize, options, this);
            if (options.drawSVG || options.drawLayers) {
              const layers = glyphPath._layers;
              if (layers && layers.length) {
                for (let l = 0; l < layers.length; l++) {
                  const layer = layers[l];
                  fullPath._layers.push(layer);
                }
                return;
              }
            }
            fullPath.extend(glyphPath);
          });
          return fullPath;
        };
        Font.prototype.getPaths = function(text, x, y, fontSize, options) {
          options = Object.assign({}, this.defaultRenderOptions, options);
          const glyphPaths = [];
          this.forEachGlyph(text, x, y, fontSize, options, function(glyph, gX, gY, gFontSize) {
            const glyphPath = glyph.getPath(gX, gY, gFontSize, options, this);
            glyphPaths.push(glyphPath);
          });
          return glyphPaths;
        };
        Font.prototype.getAdvanceWidth = function(text, fontSize, options) {
          options = Object.assign({}, this.defaultRenderOptions, options);
          return this.forEachGlyph(text, 0, 0, fontSize, options, function() {
          });
        };
        Font.prototype.draw = function(ctx, text, x, y, fontSize, options) {
          const path = this.getPath(text, x, y, fontSize, options);
          path.draw(ctx);
        };
        Font.prototype.drawPoints = function(ctx, text, x, y, fontSize, options) {
          options = Object.assign({}, this.defaultRenderOptions, options);
          this.forEachGlyph(text, x, y, fontSize, options, function(glyph, gX, gY, gFontSize) {
            glyph.drawPoints(ctx, gX, gY, gFontSize, options, this);
          });
        };
        Font.prototype.drawMetrics = function(ctx, text, x, y, fontSize, options) {
          options = Object.assign({}, this.defaultRenderOptions, options);
          this.forEachGlyph(text, x, y, fontSize, options, function(glyph, gX, gY, gFontSize) {
            glyph.drawMetrics(ctx, gX, gY, gFontSize);
          });
        };
        Font.prototype.getEnglishName = function(name) {
          const translations = (this.names.unicode || this.names.macintosh || this.names.windows)[name];
          if (translations) {
            return translations.en;
          }
        };
        Font.prototype.validate = function() {
          const warnings = [];
          const _this = this;
          function assert(predicate, message) {
            if (!predicate) {
              console.warn(`[opentype.js] ${message}`);
              warnings.push(message);
            }
          }
          function assertNamePresent(name) {
            const englishName = _this.getEnglishName(name);
            assert(
              englishName && englishName.trim().length > 0,
              "No English " + name + " specified."
            );
          }
          assertNamePresent("fontFamily");
          assertNamePresent("weightName");
          assertNamePresent("manufacturer");
          assertNamePresent("copyright");
          assertNamePresent("version");
          assert(this.unitsPerEm > 0, "No unitsPerEm specified.");
          if (this.tables.colr) {
            const baseGlyphs = this.tables.colr.baseGlyphRecords;
            let previousID = -1;
            for (let b = 0; b < baseGlyphs.length; b++) {
              const currentGlyphID = baseGlyphs[b].glyphID;
              assert(previousID < baseGlyphs[b].glyphID, `baseGlyphs must be sorted by GlyphID in ascending order, but glyphID ${currentGlyphID} comes after ${previousID}`);
              if (previousID > baseGlyphs[b].glyphID) {
                break;
              }
              previousID = currentGlyphID;
            }
          }
          return warnings;
        };
        Font.prototype.toTables = function() {
          return sfnt_default.fontToTable(this);
        };
        Font.prototype.toBuffer = function() {
          console.warn("Font.toBuffer is deprecated. Use Font.toArrayBuffer instead.");
          return this.toArrayBuffer();
        };
        Font.prototype.toArrayBuffer = function() {
          const sfntTable = this.toTables();
          const bytes = sfntTable.encode();
          const buffer = new ArrayBuffer(bytes.length);
          const intArray = new Uint8Array(buffer);
          for (let i = 0; i < bytes.length; i++) {
            intArray[i] = bytes[i];
          }
          return buffer;
        };
        Font.prototype.download = function() {
          console.error("DEPRECATED: platform-specific actions are to be implemented on user-side");
        };
        Font.prototype.fsSelectionValues = {
          ITALIC: 1,
          //1
          UNDERSCORE: 2,
          //2
          NEGATIVE: 4,
          //4
          OUTLINED: 8,
          //8
          STRIKEOUT: 16,
          //16
          BOLD: 32,
          //32
          REGULAR: 64,
          //64
          USER_TYPO_METRICS: 128,
          //128
          WWS: 256,
          //256
          OBLIQUE: 512
          //512
        };
        Font.prototype.macStyleValues = {
          BOLD: 1,
          //1
          ITALIC: 2,
          //2
          UNDERLINE: 4,
          //4
          OUTLINED: 8,
          //8
          SHADOW: 16,
          //16
          CONDENSED: 32,
          //32
          EXTENDED: 64
          //64
        };
        Font.prototype.usWidthClasses = {
          ULTRA_CONDENSED: 1,
          EXTRA_CONDENSED: 2,
          CONDENSED: 3,
          SEMI_CONDENSED: 4,
          MEDIUM: 5,
          SEMI_EXPANDED: 6,
          EXPANDED: 7,
          EXTRA_EXPANDED: 8,
          ULTRA_EXPANDED: 9
        };
        Font.prototype.usWeightClasses = {
          THIN: 100,
          EXTRA_LIGHT: 200,
          LIGHT: 300,
          NORMAL: 400,
          MEDIUM: 500,
          SEMI_BOLD: 600,
          BOLD: 700,
          EXTRA_BOLD: 800,
          BLACK: 900
        };
        var font_default = Font;
        function parseHvarTable(data2, start) {
          const p = new parse_default.Parser(data2, start);
          const tableVersionMajor = p.parseUShort();
          const tableVersionMinor = p.parseUShort();
          if (tableVersionMajor !== 1) {
            console.warn(`Unsupported hvar table version ${tableVersionMajor}.${tableVersionMinor}`);
          }
          const version = [
            tableVersionMajor,
            tableVersionMinor
          ];
          const itemVariationStore = p.parsePointer32(function() {
            return this.parseItemVariationStore();
          });
          const advanceWidth = p.parsePointer32(function() {
            return this.parseDeltaSetIndexMap();
          });
          const lsb = p.parsePointer32(function() {
            return this.parseDeltaSetIndexMap();
          });
          const rsb = p.parsePointer32(function() {
            return this.parseDeltaSetIndexMap();
          });
          return {
            version,
            itemVariationStore,
            advanceWidth,
            lsb,
            rsb
          };
        }
        function makeHvarTable() {
          console.warn("Writing of hvar tables is not yet supported.");
        }
        var hvar_default = { make: makeHvarTable, parse: parseHvarTable };
        var attachList = function() {
          return {
            coverage: this.parsePointer(Parser.coverage),
            attachPoints: this.parseList(Parser.pointer(Parser.uShortList))
          };
        };
        var caretValue = function() {
          var format = this.parseUShort();
          check_default.argument(
            format === 1 || format === 2 || format === 3,
            "Unsupported CaretValue table version."
          );
          if (format === 1) {
            return { coordinate: this.parseShort() };
          } else if (format === 2) {
            return { pointindex: this.parseShort() };
          } else if (format === 3) {
            return { coordinate: this.parseShort() };
          }
        };
        var ligGlyph = function() {
          return this.parseList(Parser.pointer(caretValue));
        };
        var ligCaretList = function() {
          return {
            coverage: this.parsePointer(Parser.coverage),
            ligGlyphs: this.parseList(Parser.pointer(ligGlyph))
          };
        };
        var markGlyphSets = function() {
          this.parseUShort();
          return this.parseList(Parser.pointer(Parser.coverage));
        };
        function parseGDEFTable(data2, start) {
          start = start || 0;
          const p = new Parser(data2, start);
          const tableVersion = p.parseVersion(1);
          check_default.argument(
            tableVersion === 1 || tableVersion === 1.2 || tableVersion === 1.3,
            "Unsupported GDEF table version."
          );
          var gdef = {
            version: tableVersion,
            classDef: p.parsePointer(Parser.classDef),
            attachList: p.parsePointer(attachList),
            ligCaretList: p.parsePointer(ligCaretList),
            markAttachClassDef: p.parsePointer(Parser.classDef)
          };
          if (tableVersion >= 1.2) {
            gdef.markGlyphSets = p.parsePointer(markGlyphSets);
          }
          return gdef;
        }
        var gdef_default = { parse: parseGDEFTable };
        var subtableParsers2 = new Array(10);
        subtableParsers2[1] = function parseLookup12() {
          const start = this.offset + this.relativeOffset;
          const posformat = this.parseUShort();
          if (posformat === 1) {
            return {
              posFormat: 1,
              coverage: this.parsePointer(Parser.coverage),
              value: this.parseValueRecord()
            };
          } else if (posformat === 2) {
            return {
              posFormat: 2,
              coverage: this.parsePointer(Parser.coverage),
              values: this.parseValueRecordList()
            };
          }
          check_default.assert(false, "0x" + start.toString(16) + ": GPOS lookup type 1 format must be 1 or 2.");
        };
        subtableParsers2[2] = function parseLookup22() {
          const start = this.offset + this.relativeOffset;
          const posFormat = this.parseUShort();
          check_default.assert(posFormat === 1 || posFormat === 2, "0x" + start.toString(16) + ": GPOS lookup type 2 format must be 1 or 2.");
          const coverage = this.parsePointer(Parser.coverage);
          const valueFormat1 = this.parseUShort();
          const valueFormat2 = this.parseUShort();
          if (posFormat === 1) {
            return {
              posFormat,
              coverage,
              valueFormat1,
              valueFormat2,
              pairSets: this.parseList(Parser.pointer(Parser.list(function() {
                return {
                  // pairValueRecord
                  secondGlyph: this.parseUShort(),
                  value1: this.parseValueRecord(valueFormat1),
                  value2: this.parseValueRecord(valueFormat2)
                };
              })))
            };
          } else if (posFormat === 2) {
            const classDef1 = this.parsePointer(Parser.classDef);
            const classDef2 = this.parsePointer(Parser.classDef);
            const class1Count = this.parseUShort();
            const class2Count = this.parseUShort();
            return {
              // Class Pair Adjustment
              posFormat,
              coverage,
              valueFormat1,
              valueFormat2,
              classDef1,
              classDef2,
              class1Count,
              class2Count,
              classRecords: this.parseList(class1Count, Parser.list(class2Count, function() {
                return {
                  value1: this.parseValueRecord(valueFormat1),
                  value2: this.parseValueRecord(valueFormat2)
                };
              }))
            };
          }
        };
        subtableParsers2[3] = function parseLookup32() {
          return { error: "GPOS Lookup 3 not supported" };
        };
        subtableParsers2[4] = function parseLookup42() {
          return { error: "GPOS Lookup 4 not supported" };
        };
        subtableParsers2[5] = function parseLookup52() {
          return { error: "GPOS Lookup 5 not supported" };
        };
        subtableParsers2[6] = function parseLookup62() {
          return { error: "GPOS Lookup 6 not supported" };
        };
        subtableParsers2[7] = function parseLookup72() {
          return { error: "GPOS Lookup 7 not supported" };
        };
        subtableParsers2[8] = function parseLookup82() {
          return { error: "GPOS Lookup 8 not supported" };
        };
        subtableParsers2[9] = function parseLookup9() {
          return { error: "GPOS Lookup 9 not supported" };
        };
        function parseGposTable(data2, start) {
          start = start || 0;
          const p = new Parser(data2, start);
          const tableVersion = p.parseVersion(1);
          check_default.argument(tableVersion === 1 || tableVersion === 1.1, "Unsupported GPOS table version " + tableVersion);
          if (tableVersion === 1) {
            return {
              version: tableVersion,
              scripts: p.parseScriptList(),
              features: p.parseFeatureList(),
              lookups: p.parseLookupList(subtableParsers2)
            };
          } else {
            return {
              version: tableVersion,
              scripts: p.parseScriptList(),
              features: p.parseFeatureList(),
              lookups: p.parseLookupList(subtableParsers2),
              variations: p.parseFeatureVariationsList()
            };
          }
        }
        var subtableMakers2 = new Array(10);
        function makeGposTable(gpos) {
          return new table_default.Table("GPOS", [
            { name: "version", type: "ULONG", value: 65536 },
            { name: "scripts", type: "TABLE", value: new table_default.ScriptList(gpos.scripts) },
            { name: "features", type: "TABLE", value: new table_default.FeatureList(gpos.features) },
            { name: "lookups", type: "TABLE", value: new table_default.LookupList(gpos.lookups, subtableMakers2) }
          ]);
        }
        var gpos_default = { parse: parseGposTable, make: makeGposTable };
        function parseWindowsKernTable(p) {
          const pairs = {};
          p.skip("uShort");
          const subtableVersion = p.parseUShort();
          check_default.argument(subtableVersion === 0, "Unsupported kern sub-table version.");
          p.skip("uShort", 2);
          const nPairs = p.parseUShort();
          p.skip("uShort", 3);
          for (let i = 0; i < nPairs; i += 1) {
            const leftIndex = p.parseUShort();
            const rightIndex = p.parseUShort();
            const value = p.parseShort();
            pairs[leftIndex + "," + rightIndex] = value;
          }
          return pairs;
        }
        function parseMacKernTable(p) {
          const pairs = {};
          p.skip("uShort");
          const nTables = p.parseULong();
          if (nTables > 1) {
            console.warn("Only the first kern subtable is supported.");
          }
          p.skip("uLong");
          const coverage = p.parseUShort();
          const subtableVersion = coverage & 255;
          p.skip("uShort");
          if (subtableVersion === 0) {
            const nPairs = p.parseUShort();
            p.skip("uShort", 3);
            for (let i = 0; i < nPairs; i += 1) {
              const leftIndex = p.parseUShort();
              const rightIndex = p.parseUShort();
              const value = p.parseShort();
              pairs[leftIndex + "," + rightIndex] = value;
            }
          }
          return pairs;
        }
        function parseKernTable(data2, start) {
          const p = new parse_default.Parser(data2, start);
          const tableVersion = p.parseUShort();
          if (tableVersion === 0) {
            return parseWindowsKernTable(p);
          } else if (tableVersion === 1) {
            return parseMacKernTable(p);
          } else {
            throw new Error("Unsupported kern table version (" + tableVersion + ").");
          }
        }
        var kern_default = { parse: parseKernTable };
        function parseLocaTable(data2, start, numGlyphs, shortVersion) {
          const p = new parse_default.Parser(data2, start);
          const parseFn = shortVersion ? p.parseUShort : p.parseULong;
          const glyphOffsets = [];
          for (let i = 0; i < numGlyphs + 1; i += 1) {
            let glyphOffset = parseFn.call(p);
            if (shortVersion) {
              glyphOffset *= 2;
            }
            glyphOffsets.push(glyphOffset);
          }
          return glyphOffsets;
        }
        var loca_default = { parse: parseLocaTable };
        function parseOpenTypeTableEntries(data2, numTables) {
          const tableEntries = [];
          let p = 12;
          for (let i = 0; i < numTables; i += 1) {
            const tag = parse_default.getTag(data2, p);
            const checksum = parse_default.getULong(data2, p + 4);
            const offset = parse_default.getULong(data2, p + 8);
            const length = parse_default.getULong(data2, p + 12);
            tableEntries.push({ tag, checksum, offset, length, compression: false });
            p += 16;
          }
          return tableEntries;
        }
        function parseWOFFTableEntries(data2, numTables) {
          const tableEntries = [];
          let p = 44;
          for (let i = 0; i < numTables; i += 1) {
            const tag = parse_default.getTag(data2, p);
            const offset = parse_default.getULong(data2, p + 4);
            const compLength = parse_default.getULong(data2, p + 8);
            const origLength = parse_default.getULong(data2, p + 12);
            let compression;
            if (compLength < origLength) {
              compression = "WOFF";
            } else {
              compression = false;
            }
            tableEntries.push({
              tag,
              offset,
              compression,
              compressedLength: compLength,
              length: origLength
            });
            p += 20;
          }
          return tableEntries;
        }
        function uncompressTable(data2, tableEntry) {
          if (tableEntry.compression === "WOFF") {
            const inBuffer = new Uint8Array(data2.buffer, tableEntry.offset + 2, tableEntry.compressedLength - 2);
            const outBuffer = new Uint8Array(tableEntry.length);
            tinf_uncompress(inBuffer, outBuffer);
            if (outBuffer.byteLength !== tableEntry.length) {
              throw new Error("Decompression error: " + tableEntry.tag + " decompressed length doesn't match recorded length");
            }
            const view = new DataView(outBuffer.buffer, 0);
            return { data: view, offset: 0 };
          } else {
            return { data: data2, offset: tableEntry.offset };
          }
        }
        function parseBuffer(buffer, opt = {}) {
          let indexToLocFormat;
          let ltagTable;
          const font = new font_default({ empty: true });
          if (buffer.constructor !== ArrayBuffer) {
            buffer = new Uint8Array(buffer).buffer;
          }
          const data2 = new DataView(buffer, 0);
          let numTables;
          let tableEntries = [];
          const signature = parse_default.getTag(data2, 0);
          if (signature === String.fromCharCode(0, 1, 0, 0) || signature === "true" || signature === "typ1") {
            font.outlinesFormat = "truetype";
            numTables = parse_default.getUShort(data2, 4);
            tableEntries = parseOpenTypeTableEntries(data2, numTables);
          } else if (signature === "OTTO") {
            font.outlinesFormat = "cff";
            numTables = parse_default.getUShort(data2, 4);
            tableEntries = parseOpenTypeTableEntries(data2, numTables);
          } else if (signature === "wOFF") {
            const flavor = parse_default.getTag(data2, 4);
            if (flavor === String.fromCharCode(0, 1, 0, 0)) {
              font.outlinesFormat = "truetype";
            } else if (flavor === "OTTO") {
              font.outlinesFormat = "cff";
            } else {
              throw new Error("Unsupported OpenType flavor " + signature);
            }
            numTables = parse_default.getUShort(data2, 12);
            tableEntries = parseWOFFTableEntries(data2, numTables);
          } else if (signature === "wOF2") {
            const issue = "https://github.com/opentypejs/opentype.js/issues/183#issuecomment-1147228025";
            throw new Error("WOFF2 require an external decompressor library, see examples at: " + issue);
          } else {
            throw new Error("Unsupported OpenType signature " + signature);
          }
          let cffTableEntry;
          let cff2TableEntry;
          let fvarTableEntry;
          let statTableEntry;
          let gvarTableEntry;
          let cvarTableEntry;
          let avarTableEntry;
          let glyfTableEntry;
          let gdefTableEntry;
          let gposTableEntry;
          let gsubTableEntry;
          let hmtxTableEntry;
          let hvarTableEntry;
          let kernTableEntry;
          let locaTableEntry;
          let nameTableEntry;
          let metaTableEntry;
          let p;
          for (let i = 0; i < numTables; i += 1) {
            const tableEntry = tableEntries[i];
            let table;
            switch (tableEntry.tag) {
              case "avar":
                avarTableEntry = tableEntry;
                break;
              case "cmap":
                table = uncompressTable(data2, tableEntry);
                font.tables.cmap = cmap_default.parse(table.data, table.offset);
                font.encoding = new CmapEncoding(font.tables.cmap);
                break;
              case "cvt ":
                table = uncompressTable(data2, tableEntry);
                p = new parse_default.Parser(table.data, table.offset);
                font.tables.cvt = p.parseShortList(tableEntry.length / 2);
                break;
              case "fvar":
                fvarTableEntry = tableEntry;
                break;
              case "STAT":
                statTableEntry = tableEntry;
                break;
              case "gvar":
                gvarTableEntry = tableEntry;
                break;
              case "cvar":
                cvarTableEntry = tableEntry;
                break;
              case "fpgm":
                table = uncompressTable(data2, tableEntry);
                p = new parse_default.Parser(table.data, table.offset);
                font.tables.fpgm = p.parseByteList(tableEntry.length);
                break;
              case "head":
                table = uncompressTable(data2, tableEntry);
                font.tables.head = head_default.parse(table.data, table.offset);
                font.unitsPerEm = font.tables.head.unitsPerEm;
                indexToLocFormat = font.tables.head.indexToLocFormat;
                break;
              case "hhea":
                table = uncompressTable(data2, tableEntry);
                font.tables.hhea = hhea_default.parse(table.data, table.offset);
                font.ascender = font.tables.hhea.ascender;
                font.descender = font.tables.hhea.descender;
                font.numberOfHMetrics = font.tables.hhea.numberOfHMetrics;
                break;
              case "HVAR":
                hvarTableEntry = tableEntry;
                break;
              case "hmtx":
                hmtxTableEntry = tableEntry;
                break;
              case "ltag":
                table = uncompressTable(data2, tableEntry);
                ltagTable = ltag_default.parse(table.data, table.offset);
                break;
              case "COLR":
                table = uncompressTable(data2, tableEntry);
                font.tables.colr = colr_default.parse(table.data, table.offset);
                break;
              case "CPAL":
                table = uncompressTable(data2, tableEntry);
                font.tables.cpal = cpal_default.parse(table.data, table.offset);
                break;
              case "maxp":
                table = uncompressTable(data2, tableEntry);
                font.tables.maxp = maxp_default.parse(table.data, table.offset);
                font.numGlyphs = font.tables.maxp.numGlyphs;
                break;
              case "name":
                nameTableEntry = tableEntry;
                break;
              case "OS/2":
                table = uncompressTable(data2, tableEntry);
                font.tables.os2 = os2_default.parse(table.data, table.offset);
                break;
              case "post":
                table = uncompressTable(data2, tableEntry);
                font.tables.post = post_default.parse(table.data, table.offset);
                font.glyphNames = new GlyphNames(font.tables.post);
                break;
              case "prep":
                table = uncompressTable(data2, tableEntry);
                p = new parse_default.Parser(table.data, table.offset);
                font.tables.prep = p.parseByteList(tableEntry.length);
                break;
              case "glyf":
                glyfTableEntry = tableEntry;
                break;
              case "loca":
                locaTableEntry = tableEntry;
                break;
              case "CFF ":
                cffTableEntry = tableEntry;
                break;
              case "CFF2":
                cff2TableEntry = tableEntry;
                break;
              case "kern":
                kernTableEntry = tableEntry;
                break;
              case "GDEF":
                gdefTableEntry = tableEntry;
                break;
              case "GPOS":
                gposTableEntry = tableEntry;
                break;
              case "GSUB":
                gsubTableEntry = tableEntry;
                break;
              case "meta":
                metaTableEntry = tableEntry;
                break;
              case "gasp":
                try {
                  table = uncompressTable(data2, tableEntry);
                  font.tables.gasp = gasp_default.parse(table.data, table.offset);
                } catch (e) {
                  console.warn("Failed to parse gasp table, skipping.");
                  console.warn(e);
                }
                break;
              case "SVG ":
                table = uncompressTable(data2, tableEntry);
                font.tables.svg = svg_default.parse(table.data, table.offset);
                break;
              default:
                break;
            }
          }
          const nameTable = uncompressTable(data2, nameTableEntry);
          font.tables.name = name_default.parse(nameTable.data, nameTable.offset, ltagTable);
          font.names = font.tables.name;
          if (glyfTableEntry && locaTableEntry) {
            const shortVersion = indexToLocFormat === 0;
            const locaTable = uncompressTable(data2, locaTableEntry);
            const locaOffsets = loca_default.parse(locaTable.data, locaTable.offset, font.numGlyphs, shortVersion);
            const glyfTable = uncompressTable(data2, glyfTableEntry);
            font.glyphs = glyf_default.parse(glyfTable.data, glyfTable.offset, locaOffsets, font, opt);
          } else if (cffTableEntry) {
            const cffTable = uncompressTable(data2, cffTableEntry);
            cff_default.parse(cffTable.data, cffTable.offset, font, opt);
          } else if (cff2TableEntry) {
            const cffTable2 = uncompressTable(data2, cff2TableEntry);
            cff_default.parse(cffTable2.data, cffTable2.offset, font, opt);
          } else {
            throw new Error("Font doesn't contain TrueType, CFF or CFF2 outlines.");
          }
          const hmtxTable = uncompressTable(data2, hmtxTableEntry);
          hmtx_default.parse(font, hmtxTable.data, hmtxTable.offset, font.numberOfHMetrics, font.numGlyphs, font.glyphs, opt);
          addGlyphNames(font, opt);
          if (kernTableEntry) {
            const kernTable = uncompressTable(data2, kernTableEntry);
            font.kerningPairs = kern_default.parse(kernTable.data, kernTable.offset);
          } else {
            font.kerningPairs = {};
          }
          if (gdefTableEntry) {
            const gdefTable = uncompressTable(data2, gdefTableEntry);
            font.tables.gdef = gdef_default.parse(gdefTable.data, gdefTable.offset);
          }
          if (gposTableEntry) {
            const gposTable = uncompressTable(data2, gposTableEntry);
            font.tables.gpos = gpos_default.parse(gposTable.data, gposTable.offset);
            font.position.init();
          }
          if (gsubTableEntry) {
            const gsubTable = uncompressTable(data2, gsubTableEntry);
            font.tables.gsub = gsub_default.parse(gsubTable.data, gsubTable.offset);
          }
          if (fvarTableEntry) {
            const fvarTable = uncompressTable(data2, fvarTableEntry);
            font.tables.fvar = fvar_default.parse(fvarTable.data, fvarTable.offset, font.names);
          }
          if (statTableEntry) {
            const statTable = uncompressTable(data2, statTableEntry);
            font.tables.stat = stat_default.parse(statTable.data, statTable.offset, font.tables.fvar);
          }
          if (gvarTableEntry) {
            if (!fvarTableEntry) {
              console.warn("This font provides a gvar table, but no fvar table, which is required for variable fonts.");
            }
            if (!glyfTableEntry) {
              console.warn("This font provides a gvar table, but no glyf table. Glyph variation only works with TrueType outlines.");
            }
            const gvarTable = uncompressTable(data2, gvarTableEntry);
            font.tables.gvar = gvar_default.parse(gvarTable.data, gvarTable.offset, font.tables.fvar, font.glyphs);
          }
          if (cvarTableEntry) {
            if (!fvarTableEntry) {
              console.warn("This font provides a cvar table, but no fvar table, which is required for variable fonts.");
            }
            if (!font.tables.cvt) {
              console.warn("This font provides a cvar table, but no cvt table which could be made variable.");
            }
            if (!glyfTableEntry) {
              console.warn("This font provides a gvar table, but no glyf table. Glyph variation only works with TrueType outlines.");
            }
            const cvarTable = uncompressTable(data2, cvarTableEntry);
            font.tables.cvar = cvar_default.parse(cvarTable.data, cvarTable.offset, font.tables.fvar, font.tables.cvt || []);
          }
          if (avarTableEntry) {
            if (!fvarTableEntry) {
              console.warn("This font provides an avar table, but no fvar table, which is required for variable fonts.");
            }
            const avarTable = uncompressTable(data2, avarTableEntry);
            font.tables.avar = avar_default.parse(avarTable.data, avarTable.offset, font.tables.fvar);
          }
          if (hvarTableEntry) {
            if (!fvarTableEntry) {
              console.warn("This font provides an HVAR table, but no fvar table, which is required for variable fonts.");
            }
            if (!hmtxTableEntry) {
              console.warn("This font provides an HVAR table, but no hmtx table to vary.");
            }
            const hvarTable = uncompressTable(data2, hvarTableEntry);
            font.tables.hvar = hvar_default.parse(hvarTable.data, hvarTable.offset, font.tables.fvar);
          }
          if (metaTableEntry) {
            const metaTable = uncompressTable(data2, metaTableEntry);
            font.tables.meta = meta_default.parse(metaTable.data, metaTable.offset);
            font.metas = font.tables.meta;
          }
          font.palettes = new PaletteManager(font);
          return font;
        }
        function load() {
          console.error("DEPRECATED! migrate to: opentype.parse(buffer, opt) See: https://github.com/opentypejs/opentype.js/issues/675");
        }
        function loadSync() {
          console.error('DEPRECATED! migrate to: opentype.parse(require("fs").readFileSync(url), opt)');
        }
        return __toCommonJS(opentype_exports);
      })();
      (function(root, factory) {
        if (typeof define === "function" && define.amd) define(factory);
        else if (typeof module === "object" && module.exports) module.exports = factory();
        else root.opentype = factory();
      })(typeof self !== "undefined" ? self : exports, () => ({ ...opentype2, "default": opentype2 }));
    }
  });

  // node_modules/brotli-lib/dist/decode.js
  var compressedDictionary = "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";
  new Uint32Array([
    0,
    0,
    0,
    0,
    0,
    4096,
    9216,
    21504,
    35840,
    44032,
    53248,
    63488,
    74752,
    87040,
    93696,
    100864,
    104704,
    106752,
    108928,
    113536,
    115968,
    118528,
    119872,
    121280,
    122016
  ]);
  new Uint8Array([
    0,
    0,
    0,
    0,
    10,
    10,
    11,
    11,
    10,
    10,
    10,
    10,
    10,
    9,
    9,
    8,
    7,
    7,
    8,
    7,
    7,
    6,
    6,
    5,
    5
  ]);
  var MAX_HUFFMAN_TABLE_SIZE = Int32Array.from([
    256,
    402,
    436,
    468,
    500,
    534,
    566,
    598,
    630,
    662,
    694,
    726,
    758,
    790,
    822,
    854,
    886,
    920,
    952,
    984,
    1016,
    1048,
    1080
  ]);
  var CODE_LENGTH_CODE_ORDER = Int32Array.from([
    1,
    2,
    3,
    4,
    0,
    5,
    17,
    6,
    16,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15
  ]);
  var DISTANCE_SHORT_CODE_INDEX_OFFSET = Int32Array.from([
    0,
    3,
    2,
    1,
    0,
    0,
    0,
    0,
    0,
    0,
    3,
    3,
    3,
    3,
    3,
    3
  ]);
  var DISTANCE_SHORT_CODE_VALUE_OFFSET = Int32Array.from([
    0,
    0,
    0,
    0,
    -1,
    1,
    -2,
    2,
    -3,
    3,
    -1,
    1,
    -2,
    2,
    -3,
    3
  ]);
  var FIXED_TABLE = Int32Array.from([
    131072,
    131076,
    131075,
    196610,
    131072,
    131076,
    131075,
    262145,
    131072,
    131076,
    131075,
    196610,
    131072,
    131076,
    131075,
    262149
  ]);
  var BLOCK_LENGTH_OFFSET = Int32Array.from([
    1,
    5,
    9,
    13,
    17,
    25,
    33,
    41,
    49,
    65,
    81,
    97,
    113,
    145,
    177,
    209,
    241,
    305,
    369,
    497,
    753,
    1265,
    2289,
    4337,
    8433,
    16625
  ]);
  var BLOCK_LENGTH_N_BITS = Int32Array.from([
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    6,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    24
  ]);
  var INSERT_LENGTH_N_BITS = Int16Array.from([
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    7,
    8,
    9,
    10,
    12,
    14,
    24
  ]);
  var COPY_LENGTH_N_BITS = Int16Array.from([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    7,
    8,
    9,
    10,
    24
  ]);
  var CMD_LOOKUP = /* @__PURE__ */ new Int16Array(2816);
  unpackCommandLookupTable(CMD_LOOKUP);
  var IS_LITTLE_ENDIAN = new Uint16Array(new Uint8Array([1, 0]).buffer)[0] === 1;
  var _scratchCount = /* @__PURE__ */ new Int32Array(16);
  var _scratchOffset = /* @__PURE__ */ new Int32Array(16);
  var _scratchSorted = /* @__PURE__ */ new Int32Array(1080);
  var _scratchHCLTable = /* @__PURE__ */ new Int32Array(33);
  var _scratchCLCL = /* @__PURE__ */ new Int32Array(18);
  var _scratchCodeLengths = /* @__PURE__ */ new Int32Array(1080);
  var _scratchSymbols = /* @__PURE__ */ new Int32Array(4);
  var _scratchMtf = /* @__PURE__ */ new Int32Array(256);
  var _scratchCtxMapTable = /* @__PURE__ */ new Int32Array(1081);
  function log2floor(i) {
    let result = -1;
    let step = 16;
    let v = i;
    while (step > 0) {
      let next = v >> step;
      if (next !== 0) {
        result += step;
        v = next;
      }
      step = step >> 1;
    }
    return result + v;
  }
  function calculateDistanceAlphabetSize(npostfix, ndirect, maxndistbits) {
    return 16 + ndirect + 2 * (maxndistbits << npostfix);
  }
  function calculateDistanceAlphabetLimit(s, maxDistance, npostfix, ndirect) {
    if (maxDistance < ndirect + (2 << npostfix)) return makeError(s, -23);
    const offset = (maxDistance - ndirect >> npostfix) + 4;
    const ndistbits = log2floor(offset) - 1;
    return ((ndistbits - 1 << 1 | offset >> ndistbits & 1) - 1 << npostfix) + (1 << npostfix) + ndirect + 16;
  }
  function unpackCommandLookupTable(cmdLookup) {
    const insertLengthOffsets = /* @__PURE__ */ new Int32Array(24);
    const copyLengthOffsets = /* @__PURE__ */ new Int32Array(24);
    copyLengthOffsets[0] = 2;
    for (let i = 0; i < 23; ++i) {
      insertLengthOffsets[i + 1] = insertLengthOffsets[i] + (1 << INSERT_LENGTH_N_BITS[i]);
      copyLengthOffsets[i + 1] = copyLengthOffsets[i] + (1 << COPY_LENGTH_N_BITS[i]);
    }
    for (let cmdCode = 0; cmdCode < 704; ++cmdCode) {
      let rangeIdx = cmdCode >> 6;
      let distanceContextOffset = -4;
      if (rangeIdx >= 2) {
        rangeIdx -= 2;
        distanceContextOffset = 0;
      }
      const insertCode = (170064 >> rangeIdx * 2 & 3) << 3 | cmdCode >> 3 & 7;
      const copyCode = (156228 >> rangeIdx * 2 & 3) << 3 | cmdCode & 7;
      const copyLengthOffset = copyLengthOffsets[copyCode];
      const distanceContext = distanceContextOffset + Math.min(copyLengthOffset, 5) - 2;
      const index = cmdCode * 4;
      cmdLookup[index] = INSERT_LENGTH_N_BITS[insertCode] | COPY_LENGTH_N_BITS[copyCode] << 8;
      cmdLookup[index + 1] = insertLengthOffsets[insertCode];
      cmdLookup[index + 2] = copyLengthOffsets[copyCode];
      cmdLookup[index + 3] = distanceContext;
    }
  }
  function decodeWindowBits(s) {
    const largeWindowEnabled = s.isLargeWindow;
    s.isLargeWindow = 0;
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    if (readFewBits(s, 1) === 0) return 16;
    let n = readFewBits(s, 3);
    if (n !== 0) return 17 + n;
    n = readFewBits(s, 3);
    if (n !== 0) {
      if (n === 1) {
        if (largeWindowEnabled === 0) return -1;
        s.isLargeWindow = 1;
        if (readFewBits(s, 1) === 1) return -1;
        n = readFewBits(s, 6);
        if (n < 10 || n > 30) return -1;
        return n;
      }
      return 8 + n;
    }
    return 17;
  }
  function attachDictionaryChunk(s, data2) {
    if (s.runningState !== 1) return makeError(s, -24);
    if (s.cdNumChunks === 0) {
      s.cdChunks = new Array(16);
      s.cdChunkOffsets = /* @__PURE__ */ new Int32Array(16);
      s.cdBlockBits = -1;
    }
    if (s.cdNumChunks === 15) return makeError(s, -27);
    s.cdChunks[s.cdNumChunks] = data2;
    s.cdNumChunks++;
    s.cdTotalSize += data2.length;
    s.cdChunkOffsets[s.cdNumChunks] = s.cdTotalSize;
    return 0;
  }
  function initState(s) {
    if (s.runningState !== 0) return makeError(s, -26);
    s.blockTrees = /* @__PURE__ */ new Int32Array(3091);
    s.blockTrees[0] = 7;
    s.distRbIdx = 3;
    let result = calculateDistanceAlphabetLimit(s, 2147483644, 3, 120);
    if (result < 0) return result;
    const maxDistanceAlphabetLimit = result;
    s.distExtraBits = new Int8Array(maxDistanceAlphabetLimit);
    s.distOffset = new Int32Array(maxDistanceAlphabetLimit);
    result = initBitReader(s);
    if (result < 0) return result;
    s.runningState = 1;
    return 0;
  }
  function close(s) {
    if (s.runningState === 0) return makeError(s, -25);
    if (s.runningState > 0) s.runningState = 11;
    return 0;
  }
  function decodeVarLenUnsignedByte(s) {
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    if (readFewBits(s, 1) !== 0) {
      const n = readFewBits(s, 3);
      if (n === 0) return 1;
      return readFewBits(s, n) + (1 << n);
    }
    return 0;
  }
  function decodeMetaBlockLength(s) {
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    s.inputEnd = readFewBits(s, 1);
    s.metaBlockLength = 0;
    s.isUncompressed = 0;
    s.isMetadata = 0;
    if (s.inputEnd !== 0 && readFewBits(s, 1) !== 0) return 0;
    const sizeNibbles = readFewBits(s, 2) + 4;
    if (sizeNibbles === 7) {
      s.isMetadata = 1;
      if (readFewBits(s, 1) !== 0) return makeError(s, -6);
      const sizeBytes = readFewBits(s, 2);
      if (sizeBytes === 0) return 0;
      for (let i = 0; i < sizeBytes; ++i) {
        if (s.bitOffset >= 16) {
          s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
          s.bitOffset -= 16;
        }
        const bits = readFewBits(s, 8);
        if (bits === 0 && i + 1 === sizeBytes && sizeBytes > 1) return makeError(s, -8);
        s.metaBlockLength += bits << i * 8;
      }
    } else for (let i = 0; i < sizeNibbles; ++i) {
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      const bits = readFewBits(s, 4);
      if (bits === 0 && i + 1 === sizeNibbles && sizeNibbles > 4) return makeError(s, -8);
      s.metaBlockLength += bits << i * 4;
    }
    s.metaBlockLength++;
    if (s.inputEnd === 0) s.isUncompressed = readFewBits(s, 1);
    return 0;
  }
  function readSymbol(tableGroup, tableIdx, s) {
    let offset = tableGroup[tableIdx];
    const v = s.accumulator32 >>> s.bitOffset;
    offset += v & 255;
    const e0 = tableGroup[offset];
    const bits = e0 >> 16;
    const sym = e0 & 65535;
    if (bits <= 8) {
      s.bitOffset += bits;
      return sym;
    }
    offset += sym;
    const mask = (1 << bits) - 1;
    offset += (v & mask) >>> 8;
    const e1 = tableGroup[offset];
    s.bitOffset += (e1 >> 16) + 8;
    return e1 & 65535;
  }
  function readBlockLength(tableGroup, tableIdx, s) {
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    const code = readSymbol(tableGroup, tableIdx, s);
    const n = BLOCK_LENGTH_N_BITS[code];
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    return BLOCK_LENGTH_OFFSET[code] + (n <= 16 ? readFewBits(s, n) : readManyBits(s, n));
  }
  function moveToFront(v, index) {
    const value = v[index];
    v.copyWithin(1, 0, index);
    v[0] = value;
  }
  function inverseMoveToFrontTransform(v, vLen) {
    const mtf = _scratchMtf;
    for (let i = 0; i < 256; ++i) mtf[i] = i;
    for (let i = 0; i < vLen; ++i) {
      const index = v[i] & 255;
      v[i] = mtf[index];
      if (index !== 0) moveToFront(mtf, index);
    }
  }
  function readHuffmanCodeLengths(codeLengthCodeLengths, numSymbols, codeLengths, s) {
    let symbol = 0;
    let prevCodeLen = 8;
    let repeat = 0;
    let repeatCodeLen = 0;
    let space = 32768;
    const table = _scratchHCLTable;
    buildHuffmanTable(table, 32, 5, codeLengthCodeLengths, 18);
    let _bo = s.bitOffset;
    let _ac = s.accumulator32;
    let _ho = s.halfOffset;
    const _sb = s.shortBuffer;
    while (symbol < numSymbols && space > 0) {
      if (_ho > 2030) {
        s.halfOffset = _ho;
        const result = readMoreInput(s);
        if (result < 0) {
          s.bitOffset = _bo;
          s.accumulator32 = _ac;
          return result;
        }
        _ho = s.halfOffset;
      }
      if (_bo >= 16) {
        _ac = _sb[_ho++] << 16 | _ac >>> 16;
        _bo -= 16;
      }
      const entry = table[_ac >>> _bo & 31];
      _bo += entry >> 16;
      const codeLen = entry & 65535;
      if (codeLen < 16) {
        repeat = 0;
        codeLengths[symbol++] = codeLen;
        if (codeLen !== 0) {
          prevCodeLen = codeLen;
          space -= 32768 >> codeLen;
        }
      } else {
        const extraBits = codeLen - 14;
        let newLen = 0;
        if (codeLen === 16) newLen = prevCodeLen;
        if (repeatCodeLen !== newLen) {
          repeat = 0;
          repeatCodeLen = newLen;
        }
        const oldRepeat = repeat;
        if (repeat > 0) {
          repeat -= 2;
          repeat = repeat << extraBits;
        }
        if (_bo >= 16) {
          _ac = _sb[_ho++] << 16 | _ac >>> 16;
          _bo -= 16;
        }
        repeat += (_ac >>> _bo & (1 << extraBits) - 1) + 3;
        _bo += extraBits;
        const repeatDelta = repeat - oldRepeat;
        if (symbol + repeatDelta > numSymbols) {
          s.bitOffset = _bo;
          s.accumulator32 = _ac;
          s.halfOffset = _ho;
          return makeError(s, -2);
        }
        codeLengths.fill(repeatCodeLen, symbol, symbol + repeatDelta);
        symbol += repeatDelta;
        if (repeatCodeLen !== 0) space -= repeatDelta << 15 - repeatCodeLen;
      }
    }
    s.bitOffset = _bo;
    s.accumulator32 = _ac;
    s.halfOffset = _ho;
    if (space !== 0) return makeError(s, -18);
    codeLengths.fill(0, symbol, numSymbols);
    return 0;
  }
  function checkDupes(s, symbols, length) {
    for (let i = 0; i < length - 1; ++i) for (let j = i + 1; j < length; ++j) if (symbols[i] === symbols[j]) return makeError(s, -7);
    return 0;
  }
  function readSimpleHuffmanCode(alphabetSizeMax, alphabetSizeLimit, tableGroup, tableIdx, s) {
    const codeLengths = _scratchCodeLengths;
    codeLengths.fill(0, 0, alphabetSizeLimit);
    const symbols = _scratchSymbols;
    const maxBits = 1 + log2floor(alphabetSizeMax - 1);
    const numSymbols = readFewBits(s, 2) + 1;
    for (let i = 0; i < numSymbols; ++i) {
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      const symbol = readFewBits(s, maxBits);
      if (symbol >= alphabetSizeLimit) return makeError(s, -15);
      symbols[i] = symbol;
    }
    const result = checkDupes(s, symbols, numSymbols);
    if (result < 0) return result;
    let histogramId = numSymbols;
    if (numSymbols === 4) histogramId += readFewBits(s, 1);
    switch (histogramId) {
      case 1:
        codeLengths[symbols[0]] = 1;
        break;
      case 2:
        codeLengths[symbols[0]] = 1;
        codeLengths[symbols[1]] = 1;
        break;
      case 3:
        codeLengths[symbols[0]] = 1;
        codeLengths[symbols[1]] = 2;
        codeLengths[symbols[2]] = 2;
        break;
      case 4:
        codeLengths[symbols[0]] = 2;
        codeLengths[symbols[1]] = 2;
        codeLengths[symbols[2]] = 2;
        codeLengths[symbols[3]] = 2;
        break;
      case 5:
        codeLengths[symbols[0]] = 1;
        codeLengths[symbols[1]] = 2;
        codeLengths[symbols[2]] = 3;
        codeLengths[symbols[3]] = 3;
    }
    return buildHuffmanTable(tableGroup, tableIdx, 8, codeLengths, alphabetSizeLimit);
  }
  function readComplexHuffmanCode(alphabetSizeLimit, skip, tableGroup, tableIdx, s) {
    const codeLengths = _scratchCodeLengths;
    const codeLengthCodeLengths = _scratchCLCL;
    codeLengthCodeLengths.fill(0);
    let space = 32;
    let numCodes = 0;
    for (let i = skip; i < 18; ++i) {
      const codeLenIdx = CODE_LENGTH_CODE_ORDER[i];
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      const p = s.accumulator32 >>> s.bitOffset & 15;
      s.bitOffset += FIXED_TABLE[p] >> 16;
      const v = FIXED_TABLE[p] & 65535;
      codeLengthCodeLengths[codeLenIdx] = v;
      if (v !== 0) {
        space -= 32 >> v;
        numCodes++;
        if (space <= 0) break;
      }
    }
    if (space !== 0 && numCodes !== 1) return makeError(s, -4);
    const result = readHuffmanCodeLengths(codeLengthCodeLengths, alphabetSizeLimit, codeLengths, s);
    if (result < 0) return result;
    return buildHuffmanTable(tableGroup, tableIdx, 8, codeLengths, alphabetSizeLimit);
  }
  function readHuffmanCode(alphabetSizeMax, alphabetSizeLimit, tableGroup, tableIdx, s) {
    if (s.halfOffset > 2030) {
      const result = readMoreInput(s);
      if (result < 0) return result;
    }
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    const simpleCodeOrSkip = readFewBits(s, 2);
    if (simpleCodeOrSkip === 1) return readSimpleHuffmanCode(alphabetSizeMax, alphabetSizeLimit, tableGroup, tableIdx, s);
    return readComplexHuffmanCode(alphabetSizeLimit, simpleCodeOrSkip, tableGroup, tableIdx, s);
  }
  function decodeContextMap(contextMapSize, contextMap, s) {
    let result;
    if (s.halfOffset > 2030) {
      result = readMoreInput(s);
      if (result < 0) return result;
    }
    const numTrees = decodeVarLenUnsignedByte(s) + 1;
    if (numTrees === 1) {
      contextMap.fill(0, 0, contextMapSize);
      return numTrees;
    }
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    const useRleForZeros = readFewBits(s, 1);
    let maxRunLengthPrefix = 0;
    if (useRleForZeros !== 0) maxRunLengthPrefix = readFewBits(s, 4) + 1;
    const alphabetSize = numTrees + maxRunLengthPrefix;
    const tableSize = MAX_HUFFMAN_TABLE_SIZE[alphabetSize + 31 >> 5];
    const table = _scratchCtxMapTable;
    const tableIdx = tableSize;
    table[tableIdx] = 0;
    result = readHuffmanCode(alphabetSize, alphabetSize, table, tableIdx, s);
    if (result < 0) return result;
    let i = 0;
    while (i < contextMapSize) {
      if (s.halfOffset > 2030) {
        result = readMoreInput(s);
        if (result < 0) return result;
      }
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      const code = readSymbol(table, tableIdx, s);
      if (code === 0) {
        contextMap[i] = 0;
        i++;
      } else if (code <= maxRunLengthPrefix) {
        if (s.bitOffset >= 16) {
          s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
          s.bitOffset -= 16;
        }
        let reps = (1 << code) + readFewBits(s, code);
        if (i + reps > contextMapSize) return makeError(s, -3);
        contextMap.fill(0, i, i + reps);
        i += reps;
      } else {
        contextMap[i] = code - maxRunLengthPrefix;
        i++;
      }
    }
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    if (readFewBits(s, 1) === 1) inverseMoveToFrontTransform(contextMap, contextMapSize);
    return numTrees;
  }
  function decodeBlockTypeAndLength(s, treeType, numBlockTypes) {
    const ringBuffers = s.rings;
    const offset = 4 + treeType * 2;
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    let blockType = readSymbol(s.blockTrees, 2 * treeType, s);
    const result = readBlockLength(s.blockTrees, 2 * treeType + 1, s);
    if (blockType === 1) blockType = ringBuffers[offset + 1] + 1;
    else if (blockType === 0) blockType = ringBuffers[offset];
    else blockType -= 2;
    if (blockType >= numBlockTypes) blockType -= numBlockTypes;
    ringBuffers[offset] = ringBuffers[offset + 1];
    ringBuffers[offset + 1] = blockType;
    return result;
  }
  function decodeLiteralBlockSwitch(s) {
    s.literalBlockLength = decodeBlockTypeAndLength(s, 0, s.numLiteralBlockTypes);
    const literalBlockType = s.rings[5];
    s.contextMapSlice = literalBlockType << 6;
    s.literalTreeIdx = s.contextMap[s.contextMapSlice] & 255;
    s.contextLookupOffset1 = s.contextModes[literalBlockType] << 9;
    s.contextLookupOffset2 = s.contextLookupOffset1 + 256;
  }
  function buildContextTreeBase(s) {
    const ctb = s.contextTreeBase;
    const cms = s.contextMapSlice;
    const cm = s.contextMap;
    const ltg = s.literalTreeGroup;
    for (let ctx = 0; ctx < 64; ctx++) ctb[ctx] = ltg[cm[cms + ctx] & 255];
  }
  function decodeCommandBlockSwitch(s) {
    s.commandBlockLength = decodeBlockTypeAndLength(s, 1, s.numCommandBlockTypes);
    s.commandTreeIdx = s.rings[7];
  }
  function decodeDistanceBlockSwitch(s) {
    s.distanceBlockLength = decodeBlockTypeAndLength(s, 2, s.numDistanceBlockTypes);
    s.distContextMapSlice = s.rings[9] << 2;
  }
  function maybeReallocateRingBuffer(s) {
    let newSize = s.maxRingBufferSize;
    if (newSize > s.expectedTotalSize) {
      const minimalNewSize = s.expectedTotalSize;
      while (newSize >> 1 > minimalNewSize) newSize = newSize >> 1;
      if (s.inputEnd === 0 && newSize < 16384 && s.maxRingBufferSize >= 16384) newSize = 16384;
    }
    if (newSize <= s.ringBufferSize) return;
    const ringBufferSizeWithSlack = newSize + 37;
    const newBuffer = new Uint8Array(ringBufferSizeWithSlack);
    const oldBuffer = s.ringBuffer;
    if (oldBuffer.length !== 0) newBuffer.set(oldBuffer.subarray(0, s.ringBufferSize), 0);
    s.ringBuffer = newBuffer;
    s.ringBufferSize = newSize;
  }
  function readNextMetablockHeader(s) {
    if (s.inputEnd !== 0) {
      s.nextRunningState = 10;
      s.runningState = 12;
      return 0;
    }
    s.literalTreeGroup = /* @__PURE__ */ new Int32Array(0);
    s.commandTreeGroup = /* @__PURE__ */ new Int32Array(0);
    s.distanceTreeGroup = /* @__PURE__ */ new Int32Array(0);
    let result;
    if (s.halfOffset > 2030) {
      result = readMoreInput(s);
      if (result < 0) return result;
    }
    result = decodeMetaBlockLength(s);
    if (result < 0) return result;
    if (s.metaBlockLength === 0 && s.isMetadata === 0) return 0;
    if (s.isUncompressed !== 0 || s.isMetadata !== 0) {
      result = jumpToByteBoundary(s);
      if (result < 0) return result;
      if (s.isMetadata === 0) s.runningState = 6;
      else s.runningState = 5;
    } else s.runningState = 3;
    if (s.isMetadata !== 0) return 0;
    s.expectedTotalSize += s.metaBlockLength;
    if (s.expectedTotalSize > 1 << 30) s.expectedTotalSize = 1 << 30;
    if (s.ringBufferSize < s.maxRingBufferSize) maybeReallocateRingBuffer(s);
    return 0;
  }
  function readMetablockPartition(s, treeType, numBlockTypes) {
    let offset = s.blockTrees[2 * treeType];
    if (numBlockTypes <= 1) {
      s.blockTrees[2 * treeType + 1] = offset;
      s.blockTrees[2 * treeType + 2] = offset;
      return 1 << 28;
    }
    const blockTypeAlphabetSize = numBlockTypes + 2;
    let result = readHuffmanCode(blockTypeAlphabetSize, blockTypeAlphabetSize, s.blockTrees, 2 * treeType, s);
    if (result < 0) return result;
    offset += result;
    s.blockTrees[2 * treeType + 1] = offset;
    const blockLengthAlphabetSize = 26;
    result = readHuffmanCode(blockLengthAlphabetSize, blockLengthAlphabetSize, s.blockTrees, 2 * treeType + 1, s);
    if (result < 0) return result;
    offset += result;
    s.blockTrees[2 * treeType + 2] = offset;
    return readBlockLength(s.blockTrees, 2 * treeType + 1, s);
  }
  function calculateDistanceLut(s, alphabetSizeLimit) {
    const distExtraBits = s.distExtraBits;
    const distOffset = s.distOffset;
    const npostfix = s.distancePostfixBits;
    const ndirect = s.numDirectDistanceCodes;
    const postfix = 1 << npostfix;
    let bits = 1;
    let half = 0;
    let i = 16;
    for (let j = 0; j < ndirect; ++j) {
      distExtraBits[i] = 0;
      distOffset[i] = j + 1;
      ++i;
    }
    while (i < alphabetSizeLimit) {
      const base = ndirect + ((2 + half << bits) - 4 << npostfix) + 1;
      for (let j = 0; j < postfix; ++j) {
        distExtraBits[i] = bits;
        distOffset[i] = base + j;
        ++i;
      }
      bits = bits + half;
      half = half ^ 1;
    }
  }
  function readMetablockHuffmanCodesAndContextMaps(s) {
    s.numLiteralBlockTypes = decodeVarLenUnsignedByte(s) + 1;
    let result = readMetablockPartition(s, 0, s.numLiteralBlockTypes);
    if (result < 0) return result;
    s.literalBlockLength = result;
    s.numCommandBlockTypes = decodeVarLenUnsignedByte(s) + 1;
    result = readMetablockPartition(s, 1, s.numCommandBlockTypes);
    if (result < 0) return result;
    s.commandBlockLength = result;
    s.numDistanceBlockTypes = decodeVarLenUnsignedByte(s) + 1;
    result = readMetablockPartition(s, 2, s.numDistanceBlockTypes);
    if (result < 0) return result;
    s.distanceBlockLength = result;
    if (s.halfOffset > 2030) {
      result = readMoreInput(s);
      if (result < 0) return result;
    }
    if (s.bitOffset >= 16) {
      s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
      s.bitOffset -= 16;
    }
    s.distancePostfixBits = readFewBits(s, 2);
    s.numDirectDistanceCodes = readFewBits(s, 4) << s.distancePostfixBits;
    s.contextModes = new Int8Array(s.numLiteralBlockTypes);
    let i = 0;
    while (i < s.numLiteralBlockTypes) {
      const limit = Math.min(i + 96, s.numLiteralBlockTypes);
      while (i < limit) {
        if (s.bitOffset >= 16) {
          s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
          s.bitOffset -= 16;
        }
        s.contextModes[i] = readFewBits(s, 2);
        i++;
      }
      if (s.halfOffset > 2030) {
        result = readMoreInput(s);
        if (result < 0) return result;
      }
    }
    const contextMapLength = s.numLiteralBlockTypes << 6;
    s.contextMap = new Int8Array(contextMapLength);
    result = decodeContextMap(contextMapLength, s.contextMap, s);
    if (result < 0) return result;
    const numLiteralTrees = result;
    s.trivialLiteralContext = 1;
    for (let j = 0; j < contextMapLength; ++j) if (s.contextMap[j] !== j >> 6) {
      s.trivialLiteralContext = 0;
      break;
    }
    s.distContextMap = new Int8Array(s.numDistanceBlockTypes << 2);
    result = decodeContextMap(s.numDistanceBlockTypes << 2, s.distContextMap, s);
    if (result < 0) return result;
    const numDistTrees = result;
    s.literalTreeGroup = new Int32Array(huffmanTreeGroupAllocSize(256, numLiteralTrees));
    result = decodeHuffmanTreeGroup(256, 256, numLiteralTrees, s, s.literalTreeGroup);
    if (result < 0) return result;
    s.commandTreeGroup = new Int32Array(huffmanTreeGroupAllocSize(704, s.numCommandBlockTypes));
    result = decodeHuffmanTreeGroup(704, 704, s.numCommandBlockTypes, s, s.commandTreeGroup);
    if (result < 0) return result;
    let distanceAlphabetSizeMax = calculateDistanceAlphabetSize(s.distancePostfixBits, s.numDirectDistanceCodes, 24);
    let distanceAlphabetSizeLimit = distanceAlphabetSizeMax;
    if (s.isLargeWindow === 1) {
      distanceAlphabetSizeMax = calculateDistanceAlphabetSize(s.distancePostfixBits, s.numDirectDistanceCodes, 62);
      result = calculateDistanceAlphabetLimit(s, 2147483644, s.distancePostfixBits, s.numDirectDistanceCodes);
      if (result < 0) return result;
      distanceAlphabetSizeLimit = result;
    }
    s.distanceTreeGroup = new Int32Array(huffmanTreeGroupAllocSize(distanceAlphabetSizeLimit, numDistTrees));
    result = decodeHuffmanTreeGroup(distanceAlphabetSizeMax, distanceAlphabetSizeLimit, numDistTrees, s, s.distanceTreeGroup);
    if (result < 0) return result;
    calculateDistanceLut(s, distanceAlphabetSizeLimit);
    s.contextMapSlice = 0;
    s.distContextMapSlice = 0;
    s.contextLookupOffset1 = s.contextModes[0] * 512;
    s.contextLookupOffset2 = s.contextLookupOffset1 + 256;
    buildContextTreeBase(s);
    s.literalTreeIdx = 0;
    s.commandTreeIdx = 0;
    s.rings[4] = 1;
    s.rings[5] = 0;
    s.rings[6] = 1;
    s.rings[7] = 0;
    s.rings[8] = 1;
    s.rings[9] = 0;
    return 0;
  }
  function copyUncompressedData(s) {
    const ringBuffer = s.ringBuffer;
    let result;
    if (s.metaBlockLength <= 0) {
      result = reload(s);
      if (result < 0) return result;
      s.runningState = 2;
      return 0;
    }
    const chunkLength = Math.min(s.ringBufferSize - s.pos, s.metaBlockLength);
    result = copyRawBytes(s, ringBuffer, s.pos, chunkLength);
    if (result < 0) return result;
    s.metaBlockLength -= chunkLength;
    s.pos += chunkLength;
    if (s.pos === s.ringBufferSize) {
      s.nextRunningState = 6;
      s.runningState = 12;
      return 0;
    }
    result = reload(s);
    if (result < 0) return result;
    s.runningState = 2;
    return 0;
  }
  function writeRingBuffer(s) {
    const toWrite = Math.min(s.outputLength - s.outputUsed, s.ringBufferBytesReady - s.ringBufferBytesWritten);
    if (toWrite !== 0) {
      s.output.set(s.ringBuffer.subarray(s.ringBufferBytesWritten, s.ringBufferBytesWritten + toWrite), s.outputOffset + s.outputUsed);
      s.outputUsed += toWrite;
      s.ringBufferBytesWritten += toWrite;
    }
    if (s.outputUsed < s.outputLength) return 0;
    return 2;
  }
  function huffmanTreeGroupAllocSize(alphabetSizeLimit, n) {
    return n + n * MAX_HUFFMAN_TABLE_SIZE[alphabetSizeLimit + 31 >> 5];
  }
  function decodeHuffmanTreeGroup(alphabetSizeMax, alphabetSizeLimit, n, s, group) {
    let next = n;
    for (let i = 0; i < n; ++i) {
      group[i] = next;
      const result = readHuffmanCode(alphabetSizeMax, alphabetSizeLimit, group, i, s);
      if (result < 0) return result;
      next += result;
    }
    return 0;
  }
  function calculateFence(s) {
    let result = s.ringBufferSize;
    if (s.isEager !== 0) result = Math.min(result, s.ringBufferBytesWritten + s.outputLength - s.outputUsed);
    return result;
  }
  function doUseDictionary(s, fence) {
    if (s.distance > 2147483644) return makeError(s, -9);
    const address = s.distance - s.maxDistance - 1 - s.cdTotalSize;
    if (address < 0) {
      const result = initializeCompoundDictionaryCopy(s, -address - 1, s.copyLength);
      if (result < 0) return result;
      s.runningState = 14;
    } else {
      ensureDictionary();
      const dictionaryData = data;
      const wordLength = s.copyLength;
      if (wordLength > 31) return makeError(s, -9);
      const shift = sizeBits[wordLength];
      if (shift === 0) return makeError(s, -9);
      let offset = offsets[wordLength];
      const wordIdx = address & (1 << shift) - 1;
      const transformIdx = address >> shift;
      offset += wordIdx * wordLength;
      const transforms = RFC_TRANSFORMS;
      if (transformIdx >= transforms.numTransforms) return makeError(s, -9);
      const len = transformDictionaryWord(s.ringBuffer, s.pos, dictionaryData, offset, wordLength, transforms, transformIdx);
      s.pos += len;
      s.metaBlockLength -= len;
      if (s.pos >= fence) {
        s.nextRunningState = 4;
        s.runningState = 12;
        return 0;
      }
      s.runningState = 4;
    }
    return 0;
  }
  function initializeCompoundDictionary(s) {
    s.cdBlockMap = /* @__PURE__ */ new Int8Array(256);
    let blockBits = 8;
    while (s.cdTotalSize - 1 >> blockBits !== 0) blockBits++;
    blockBits -= 8;
    s.cdBlockBits = blockBits;
    let cursor = 0;
    let index = 0;
    while (cursor < s.cdTotalSize) {
      while (s.cdChunkOffsets[index + 1] < cursor) index++;
      s.cdBlockMap[cursor >> blockBits] = index;
      cursor += 1 << blockBits;
    }
  }
  function initializeCompoundDictionaryCopy(s, address, length) {
    if (s.cdBlockBits === -1) initializeCompoundDictionary(s);
    let index = s.cdBlockMap[address >> s.cdBlockBits];
    while (address >= s.cdChunkOffsets[index + 1]) index++;
    if (s.cdTotalSize > address + length) return makeError(s, -9);
    s.distRbIdx = s.distRbIdx + 1 & 3;
    s.rings[s.distRbIdx] = s.distance;
    s.metaBlockLength -= length;
    s.cdBrIndex = index;
    s.cdBrOffset = address - s.cdChunkOffsets[index];
    s.cdBrLength = length;
    s.cdBrCopied = 0;
    return 0;
  }
  function copyFromCompoundDictionary(s, fence) {
    let pos = s.pos;
    const origPos = pos;
    while (s.cdBrLength !== s.cdBrCopied) {
      const space = fence - pos;
      const remChunkLength = s.cdChunkOffsets[s.cdBrIndex + 1] - s.cdChunkOffsets[s.cdBrIndex] - s.cdBrOffset;
      let length = s.cdBrLength - s.cdBrCopied;
      if (length > remChunkLength) length = remChunkLength;
      if (length > space) length = space;
      s.ringBuffer.set(s.cdChunks[s.cdBrIndex].subarray(s.cdBrOffset, s.cdBrOffset + length), pos);
      pos += length;
      s.cdBrOffset += length;
      s.cdBrCopied += length;
      if (length === remChunkLength) {
        s.cdBrIndex++;
        s.cdBrOffset = 0;
      }
      if (pos >= fence) break;
    }
    return pos - origPos;
  }
  var COMMANDS_PER_CALL = 256;
  function decodeCommands(s, fence, ringBuffer, ringBufferMask) {
    let _bo = s.bitOffset;
    let _ac = s.accumulator32;
    let _ho = s.halfOffset;
    const _sb = s.shortBuffer;
    let _pos = s.pos;
    let _mbl = s.metaBlockLength;
    let _phase = s.runningState;
    const _ctg = s.commandTreeGroup;
    const _dtg = s.distanceTreeGroup;
    const _dcm = s.distContextMap;
    const _dExtra = s.distExtraBits;
    const _dOffset = s.distOffset;
    const _ltg = s.literalTreeGroup;
    const _ctb = s.contextTreeBase;
    const _rings = s.rings;
    const _lut = LOOKUP;
    const _trivial = s.trivialLiteralContext;
    const _dpb = s.distancePostfixBits;
    const _maxBack = s.maxBackwardDistance;
    let _dcms = s.distContextMapSlice;
    let _clo1 = s.contextLookupOffset1;
    let _clo2 = s.contextLookupOffset2;
    let _cbl = s.commandBlockLength;
    let _lbl = s.literalBlockLength;
    let _dbl = s.distanceBlockLength;
    let _cti = s.commandTreeIdx;
    let _lti = s.literalTreeIdx;
    let _drbi = s.distRbIdx;
    let _maxDist = s.maxDistance;
    let _il = s.insertLength;
    let _cpl = s.copyLength;
    let _dcode = s.distanceCode;
    let _dist = s.distance;
    let _j = s.j;
    let _err = 0;
    let _budget = COMMANDS_PER_CALL;
    const _dv = new DataView(ringBuffer.buffer, ringBuffer.byteOffset, ringBuffer.byteLength);
    let result = 0;
    commandLoop: while (true) {
      if (_phase === 4) {
        if (_mbl <= 0) {
          s.runningState = 2;
          break commandLoop;
        }
        if (--_budget < 0) {
          s.runningState = 4;
          break commandLoop;
        }
        if (_ho > 2030) {
          s.halfOffset = _ho;
          result = readMoreInput(s);
          if (result < 0) {
            _err = result;
            break commandLoop;
          }
          _ho = s.halfOffset;
        }
        if (_cbl === 0) {
          s.bitOffset = _bo;
          s.accumulator32 = _ac;
          s.halfOffset = _ho;
          decodeCommandBlockSwitch(s);
          _bo = s.bitOffset;
          _ac = s.accumulator32;
          _ho = s.halfOffset;
          _cbl = s.commandBlockLength;
          _cti = s.commandTreeIdx;
        }
        _cbl--;
        if (_bo >= 16) {
          _ac = _sb[_ho++] << 16 | _ac >>> 16;
          _bo -= 16;
        }
        let cmdSym;
        {
          let _off = _ctg[_cti];
          const _v = _ac >>> _bo;
          _off += _v & 255;
          const _e0 = _ctg[_off];
          const _bits = _e0 >> 16;
          if (_bits <= 8) {
            _bo += _bits;
            cmdSym = _e0 & 65535;
          } else {
            _off += _e0 & 65535;
            _off += (_v & (1 << _bits) - 1) >>> 8;
            const _e1 = _ctg[_off];
            _bo += (_e1 >> 16) + 8;
            cmdSym = _e1 & 65535;
          }
        }
        const cmdCode = cmdSym << 2;
        const insertAndCopyExtraBits = CMD_LOOKUP[cmdCode];
        const insertLengthOffset = CMD_LOOKUP[cmdCode + 1];
        const copyLengthOffset = CMD_LOOKUP[cmdCode + 2];
        _dcode = CMD_LOOKUP[cmdCode + 3];
        if (_bo >= 16) {
          _ac = _sb[_ho++] << 16 | _ac >>> 16;
          _bo -= 16;
        }
        const insertLengthExtraBits = insertAndCopyExtraBits & 255;
        if (insertLengthExtraBits <= 16) {
          _il = insertLengthOffset + (_ac >>> _bo & (1 << insertLengthExtraBits) - 1);
          _bo += insertLengthExtraBits;
        } else {
          const iLow = _ac >>> _bo & 65535;
          _bo += 16;
          _ac = _sb[_ho++] << 16 | _ac >>> 16;
          _bo -= 16;
          _il = insertLengthOffset + (iLow | (_ac >>> _bo & (1 << insertLengthExtraBits - 16) - 1) << 16);
          _bo += insertLengthExtraBits - 16;
        }
        if (_bo >= 16) {
          _ac = _sb[_ho++] << 16 | _ac >>> 16;
          _bo -= 16;
        }
        const copyLengthExtraBits = insertAndCopyExtraBits >> 8;
        if (copyLengthExtraBits <= 16) {
          _cpl = copyLengthOffset + (_ac >>> _bo & (1 << copyLengthExtraBits) - 1);
          _bo += copyLengthExtraBits;
        } else {
          const cLow = _ac >>> _bo & 65535;
          _bo += 16;
          _ac = _sb[_ho++] << 16 | _ac >>> 16;
          _bo -= 16;
          _cpl = copyLengthOffset + (cLow | (_ac >>> _bo & (1 << copyLengthExtraBits - 16) - 1) << 16);
          _bo += copyLengthExtraBits - 16;
        }
        _j = 0;
        _phase = 7;
      }
      if (_phase <= 7) {
        if (_trivial !== 0) while (_j < _il) {
          if (_ho > 2030) {
            s.halfOffset = _ho;
            result = readMoreInput(s);
            if (result < 0) {
              _err = result;
              break commandLoop;
            }
            _ho = s.halfOffset;
          }
          if (_lbl === 0) {
            s.bitOffset = _bo;
            s.accumulator32 = _ac;
            s.halfOffset = _ho;
            decodeLiteralBlockSwitch(s);
            _bo = s.bitOffset;
            _ac = s.accumulator32;
            _ho = s.halfOffset;
            _lbl = s.literalBlockLength;
            _lti = s.literalTreeIdx;
          }
          const batchLen = Math.min(_il - _j, _lbl, fence - _pos, _ho > 2030 ? 1 : 2031 - _ho);
          const batchEnd = _j + batchLen;
          _lbl -= batchLen;
          while (_j < batchEnd) {
            if (_bo >= 16) {
              _ac = _sb[_ho++] << 16 | _ac >>> 16;
              _bo -= 16;
            }
            let _rsOff = _ltg[_lti];
            const _rsV = _ac >>> _bo;
            _rsOff += _rsV & 255;
            const _rsE0 = _ltg[_rsOff];
            const _rsBits = _rsE0 >> 16;
            if (_rsBits <= 8) {
              _bo += _rsBits;
              ringBuffer[_pos] = _rsE0 & 65535;
            } else {
              _rsOff += _rsE0 & 65535;
              _rsOff += (_rsV & (1 << _rsBits) - 1) >>> 8;
              const _rsE1 = _ltg[_rsOff];
              _bo += (_rsE1 >> 16) + 8;
              ringBuffer[_pos] = _rsE1 & 65535;
            }
            _pos++;
            _j++;
          }
          if (_pos >= fence) {
            s.nextRunningState = 7;
            s.runningState = 12;
            break;
          }
        }
        else if (_j < _il) {
          let prevByte1 = ringBuffer[_pos - 1 & ringBufferMask];
          let prevByte2 = ringBuffer[_pos - 2 & ringBufferMask];
          while (_j < _il) {
            if (_ho > 2030) {
              s.halfOffset = _ho;
              result = readMoreInput(s);
              if (result < 0) {
                _err = result;
                break commandLoop;
              }
              _ho = s.halfOffset;
            }
            if (_lbl === 0) {
              s.bitOffset = _bo;
              s.accumulator32 = _ac;
              s.halfOffset = _ho;
              decodeLiteralBlockSwitch(s);
              _bo = s.bitOffset;
              _ac = s.accumulator32;
              _ho = s.halfOffset;
              _lbl = s.literalBlockLength;
              _clo1 = s.contextLookupOffset1;
              _clo2 = s.contextLookupOffset2;
              buildContextTreeBase(s);
            }
            const batchLen = Math.min(_il - _j, _lbl, fence - _pos, _ho > 2030 ? 1 : 2031 - _ho);
            const batchEnd = _j + batchLen;
            _lbl -= batchLen;
            while (_j < batchEnd) {
              const literalContext = _lut[_clo1 + prevByte1] | _lut[_clo2 + prevByte2];
              prevByte2 = prevByte1;
              if (_bo >= 16) {
                _ac = _sb[_ho++] << 16 | _ac >>> 16;
                _bo -= 16;
              }
              {
                let _rsOff = _ctb[literalContext];
                const _rsV = _ac >>> _bo;
                _rsOff += _rsV & 255;
                const _rsE0 = _ltg[_rsOff];
                const _rsBits = _rsE0 >> 16;
                if (_rsBits <= 8) {
                  _bo += _rsBits;
                  prevByte1 = _rsE0 & 65535;
                } else {
                  _rsOff += _rsE0 & 65535;
                  _rsOff += (_rsV & (1 << _rsBits) - 1) >>> 8;
                  const _rsE1 = _ltg[_rsOff];
                  _bo += (_rsE1 >> 16) + 8;
                  prevByte1 = _rsE1 & 65535;
                }
              }
              ringBuffer[_pos] = prevByte1;
              _pos++;
              _j++;
            }
            if (_pos >= fence) {
              s.nextRunningState = 7;
              s.runningState = 12;
              break;
            }
          }
        }
        if (s.runningState === 12) break commandLoop;
        _mbl -= _il;
        if (_mbl <= 0) {
          s.runningState = 2;
          break commandLoop;
        }
        let _dsym = _dcode;
        if (_dsym < 0) _dist = _rings[_drbi];
        else {
          if (_ho > 2030) {
            s.halfOffset = _ho;
            result = readMoreInput(s);
            if (result < 0) {
              _err = result;
              break commandLoop;
            }
            _ho = s.halfOffset;
          }
          if (_dbl === 0) {
            s.bitOffset = _bo;
            s.accumulator32 = _ac;
            s.halfOffset = _ho;
            decodeDistanceBlockSwitch(s);
            _bo = s.bitOffset;
            _ac = s.accumulator32;
            _ho = s.halfOffset;
            _dbl = s.distanceBlockLength;
            _dcms = s.distContextMapSlice;
          }
          _dbl--;
          if (_bo >= 16) {
            _ac = _sb[_ho++] << 16 | _ac >>> 16;
            _bo -= 16;
          }
          const distTreeIdx = _dcm[_dcms + _dsym] & 255;
          {
            let _dOff = _dtg[distTreeIdx];
            const _dV = _ac >>> _bo;
            _dOff += _dV & 255;
            const _dE0 = _dtg[_dOff];
            const _dBits = _dE0 >> 16;
            if (_dBits <= 8) {
              _bo += _dBits;
              _dsym = _dE0 & 65535;
            } else {
              _dOff += _dE0 & 65535;
              _dOff += (_dV & (1 << _dBits) - 1) >>> 8;
              const _dE1 = _dtg[_dOff];
              _bo += (_dE1 >> 16) + 8;
              _dsym = _dE1 & 65535;
            }
          }
          if (_dsym < 16) {
            _dist = _rings[_drbi + DISTANCE_SHORT_CODE_INDEX_OFFSET[_dsym] & 3] + DISTANCE_SHORT_CODE_VALUE_OFFSET[_dsym];
            if (_dist < 0) {
              s.pos = _pos;
              s.metaBlockLength = _mbl;
              s.bitOffset = _bo;
              s.accumulator32 = _ac;
              s.halfOffset = _ho;
              s.distRbIdx = _drbi;
              s.maxDistance = _maxDist;
              s.distance = _dist;
              return makeError(s, -12);
            }
          } else {
            const extraBits = _dExtra[_dsym];
            let bits;
            if (_bo + extraBits <= 32) {
              bits = _ac >>> _bo & (1 << extraBits) - 1;
              _bo += extraBits;
            } else {
              if (_bo >= 16) {
                _ac = _sb[_ho++] << 16 | _ac >>> 16;
                _bo -= 16;
              }
              if (extraBits <= 16) {
                bits = _ac >>> _bo & (1 << extraBits) - 1;
                _bo += extraBits;
              } else {
                const dLow = _ac >>> _bo & 65535;
                _bo += 16;
                _ac = _sb[_ho++] << 16 | _ac >>> 16;
                _bo -= 16;
                bits = dLow | (_ac >>> _bo & (1 << extraBits - 16) - 1) << 16;
                _bo += extraBits - 16;
              }
            }
            _dist = _dOffset[_dsym] + (bits << _dpb);
          }
        }
        if (_maxDist !== _maxBack && _pos < _maxBack) _maxDist = _pos;
        else _maxDist = _maxBack;
        if (_dist > _maxDist) {
          s.runningState = 9;
          break commandLoop;
        }
        if (_dsym > 0) {
          _drbi = _drbi + 1 & 3;
          _rings[_drbi] = _dist;
        }
        if (_cpl > _mbl) {
          s.pos = _pos;
          s.metaBlockLength = _mbl;
          s.bitOffset = _bo;
          s.accumulator32 = _ac;
          s.halfOffset = _ho;
          s.distRbIdx = _drbi;
          s.maxDistance = _maxDist;
          s.distance = _dist;
          s.copyLength = _cpl;
          return makeError(s, -9);
        }
        _j = 0;
        _phase = 8;
      }
      {
        const _d = _dist;
        let src = _pos - _d & ringBufferMask;
        let dst = _pos;
        const _cl = _cpl - _j;
        const srcEnd = src + _cl;
        const dstEnd = dst + _cl;
        if (srcEnd < ringBufferMask && dstEnd < ringBufferMask) {
          if (_d === 1) ringBuffer.fill(ringBuffer[src], dst, dstEnd);
          else if (_d <= 8 && _cl >= 2 * _d) {
            for (let k = 0; k < _d; k++) ringBuffer[dst + k] = ringBuffer[src + k];
            let written = _d;
            let chunk = written;
            while (written + chunk <= _cl) {
              ringBuffer.copyWithin(dst + written, dst, dst + chunk);
              written += chunk;
              chunk <<= 1;
            }
            if (written < _cl) ringBuffer.copyWithin(dst + written, dst, dst + (_cl - written));
          } else if (_d >= 4 && (_cl < 12 || srcEnd > dst && dstEnd > src)) for (let k = 0; k < _cl; k += 4) _dv.setUint32(dst + k, _dv.getUint32(src + k, true), true);
          else if (_cl < 12 || srcEnd > dst && dstEnd > src) {
            const numQuads = _cl + 3 >> 2;
            for (let k = 0; k < numQuads; ++k) {
              ringBuffer[dst++] = ringBuffer[src++];
              ringBuffer[dst++] = ringBuffer[src++];
              ringBuffer[dst++] = ringBuffer[src++];
              ringBuffer[dst++] = ringBuffer[src++];
            }
          } else ringBuffer.copyWithin(dst, src, srcEnd);
          _j = _cpl;
          _mbl -= _cl;
          _pos += _cl;
        } else {
          while (_j < _cpl) {
            ringBuffer[_pos] = ringBuffer[_pos - _d & ringBufferMask];
            _mbl--;
            _pos++;
            _j++;
            if (_pos >= fence) {
              s.nextRunningState = 8;
              s.runningState = 12;
              break;
            }
          }
          if (s.runningState === 12) break commandLoop;
        }
        _phase = 4;
        continue commandLoop;
      }
    }
    s.bitOffset = _bo;
    s.accumulator32 = _ac;
    s.halfOffset = _ho;
    s.pos = _pos;
    s.metaBlockLength = _mbl;
    s.commandBlockLength = _cbl;
    s.literalBlockLength = _lbl;
    s.distanceBlockLength = _dbl;
    s.commandTreeIdx = _cti;
    s.literalTreeIdx = _lti;
    s.distContextMapSlice = _dcms;
    s.contextLookupOffset1 = _clo1;
    s.contextLookupOffset2 = _clo2;
    s.distRbIdx = _drbi;
    s.maxDistance = _maxDist;
    s.insertLength = _il;
    s.copyLength = _cpl;
    s.distanceCode = _dcode;
    s.distance = _dist;
    s.j = _j;
    return _err;
  }
  function decompress(s) {
    let result;
    if (s.runningState === 0) return makeError(s, -25);
    if (s.runningState < 0) return makeError(s, -28);
    if (s.runningState === 11) return makeError(s, -22);
    if (s.runningState === 1) {
      const windowBits = decodeWindowBits(s);
      if (windowBits === -1) return makeError(s, -11);
      s.maxRingBufferSize = 1 << windowBits;
      s.maxBackwardDistance = s.maxRingBufferSize - 16;
      s.runningState = 2;
    }
    let fence = calculateFence(s);
    let ringBufferMask = s.ringBufferSize - 1;
    let ringBuffer = s.ringBuffer;
    while (s.runningState !== 10) switch (s.runningState) {
      case 2:
        if (s.metaBlockLength < 0) return makeError(s, -10);
        result = readNextMetablockHeader(s);
        if (result < 0) return result;
        fence = calculateFence(s);
        if (s.isEager === 0 && s.pos + s.metaBlockLength <= s.ringBufferSize) fence = 2147483647;
        ringBufferMask = s.ringBufferSize - 1;
        ringBuffer = s.ringBuffer;
        continue;
      case 3:
        result = readMetablockHuffmanCodesAndContextMaps(s);
        if (result < 0) return result;
        s.runningState = 4;
        continue;
      case 4:
      case 7:
      case 8:
        result = decodeCommands(s, fence, ringBuffer, ringBufferMask);
        if (result < 0) return result;
        continue;
      case 9:
        result = doUseDictionary(s, fence);
        if (result < 0) return result;
        continue;
      case 14:
        s.pos += copyFromCompoundDictionary(s, fence);
        if (s.pos >= fence) {
          s.nextRunningState = 14;
          s.runningState = 12;
          return 2;
        }
        s.runningState = 4;
        continue;
      case 5:
        while (s.metaBlockLength > 0) {
          if (s.halfOffset > 2030) {
            result = readMoreInput(s);
            if (result < 0) return result;
          }
          if (s.bitOffset >= 16) {
            s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
            s.bitOffset -= 16;
          }
          readFewBits(s, 8);
          s.metaBlockLength--;
        }
        s.runningState = 2;
        continue;
      case 6:
        result = copyUncompressedData(s);
        if (result < 0) return result;
        continue;
      case 12:
        s.ringBufferBytesReady = Math.min(s.pos, s.ringBufferSize);
        s.runningState = 13;
        continue;
      case 13:
        result = writeRingBuffer(s);
        if (result !== 0) return result;
        if (s.pos >= s.maxBackwardDistance) s.maxDistance = s.maxBackwardDistance;
        if (s.pos >= s.ringBufferSize) {
          if (s.pos > s.ringBufferSize) ringBuffer.copyWithin(0, s.ringBufferSize, s.pos);
          s.pos = s.pos & ringBufferMask;
          s.ringBufferBytesWritten = 0;
        }
        s.runningState = s.nextRunningState;
        continue;
      default:
        return makeError(s, -28);
    }
    if (s.runningState !== 10) return makeError(s, -29);
    if (s.metaBlockLength < 0) return makeError(s, -10);
    result = jumpToByteBoundary(s);
    if (result !== 0) return result;
    result = checkHealth(s, 1);
    if (result !== 0) return result;
    return 1;
  }
  var Transforms = class {
    constructor(numTransforms, prefixSuffixLen, prefixSuffixCount) {
      this.numTransforms = 0;
      this.triplets = /* @__PURE__ */ new Int32Array(0);
      this.prefixSuffixStorage = /* @__PURE__ */ new Int8Array(0);
      this.prefixSuffixHeads = /* @__PURE__ */ new Int32Array(0);
      this.params = /* @__PURE__ */ new Int16Array(0);
      this.numTransforms = numTransforms;
      this.triplets = new Int32Array(numTransforms * 3);
      this.params = new Int16Array(numTransforms);
      this.prefixSuffixStorage = new Int8Array(prefixSuffixLen);
      this.prefixSuffixHeads = new Int32Array(prefixSuffixCount + 1);
    }
  };
  var RFC_TRANSFORMS = new Transforms(121, 167, 50);
  function unpackTransforms(prefixSuffix, prefixSuffixHeads, transforms, prefixSuffixSrc, transformsSrc) {
    const prefixSuffixBytes = toUtf8Runes(prefixSuffixSrc);
    const n = prefixSuffixBytes.length;
    let index = 1;
    let j = 0;
    for (let i = 0; i < n; ++i) {
      const c = prefixSuffixBytes[i];
      if (c === 35) prefixSuffixHeads[index++] = j;
      else prefixSuffix[j++] = c;
    }
    for (let i = 0; i < 363; ++i) transforms[i] = transformsSrc.charCodeAt(i) - 32;
  }
  unpackTransforms(RFC_TRANSFORMS.prefixSuffixStorage, RFC_TRANSFORMS.prefixSuffixHeads, RFC_TRANSFORMS.triplets, `# #s #, #e #.# the #.com/#\xC2\xA0# of # and # in # to #"#">#
#]# for # a # that #. # with #'# from # by #. The # on # as # is #ing #
	#:#ed #(# at #ly #="# of the #. This #,# not #er #al #='#ful #ive #less #est #ize #ous #`, `     !! ! ,  *!  &!  " !  ) *   * -  ! # !  #!*!  +  ,$ !  -  %  .  / #   0  1 .  "   2  3!*   4%  ! # /   5  6  7  8 0  1 &   $   9 +   :  ;  < '  !=  >  ?! 4  @ 4  2  &   A *# (   B  C& ) %  ) !*# *-% A +! *.  D! %'  & E *6  F  G% ! *A *%  H! D  I!+!  J!+   K +- *4! A  L!*4  M  N +6  O!*% +.! K *G  P +%(  ! G *D +D  Q +# *K!*G!+D!+# +G +A +4!+% +K!+4!*D!+K!*K`);
  function transformDictionaryWord(dst, dstOffset, src, srcOffset, wordLen, transforms, transformIndex) {
    let offset = dstOffset;
    const triplets = transforms.triplets;
    const prefixSuffixStorage = transforms.prefixSuffixStorage;
    const prefixSuffixHeads = transforms.prefixSuffixHeads;
    const transformOffset = 3 * transformIndex;
    const prefixIdx = triplets[transformOffset];
    const transformType = triplets[transformOffset + 1];
    const suffixIdx = triplets[transformOffset + 2];
    let prefix = prefixSuffixHeads[prefixIdx];
    const prefixEnd = prefixSuffixHeads[prefixIdx + 1];
    let suffix = prefixSuffixHeads[suffixIdx];
    const suffixEnd = prefixSuffixHeads[suffixIdx + 1];
    let omitFirst = transformType - 11;
    let omitLast = transformType;
    if (omitFirst < 1 || omitFirst > 9) omitFirst = 0;
    if (omitLast < 1 || omitLast > 9) omitLast = 0;
    while (prefix !== prefixEnd) dst[offset++] = prefixSuffixStorage[prefix++];
    let len = wordLen;
    if (omitFirst > len) omitFirst = len;
    let dictOffset = srcOffset + omitFirst;
    len -= omitFirst;
    len -= omitLast;
    let i = len;
    while (i > 0) {
      dst[offset++] = src[dictOffset++];
      i--;
    }
    if (transformType === 10 || transformType === 11) {
      let uppercaseOffset = offset - len;
      if (transformType === 10) len = 1;
      while (len > 0) {
        const c0 = dst[uppercaseOffset] & 255;
        if (c0 < 192) {
          if (c0 >= 97 && c0 <= 122) dst[uppercaseOffset] = dst[uppercaseOffset] ^ 32;
          uppercaseOffset += 1;
          len -= 1;
        } else if (c0 < 224) {
          dst[uppercaseOffset + 1] = dst[uppercaseOffset + 1] ^ 32;
          uppercaseOffset += 2;
          len -= 2;
        } else {
          dst[uppercaseOffset + 2] = dst[uppercaseOffset + 2] ^ 5;
          uppercaseOffset += 3;
          len -= 3;
        }
      }
    } else if (transformType === 21 || transformType === 22) {
      let shiftOffset = offset - len;
      const param = transforms.params[transformIndex];
      let scalar = (param & 32767) + (16777216 - (param & 32768));
      while (len > 0) {
        let step = 1;
        const c0 = dst[shiftOffset] & 255;
        if (c0 < 128) {
          scalar += c0;
          dst[shiftOffset] = scalar & 127;
        } else if (c0 < 192) {
        } else if (c0 < 224) {
          if (len >= 2) {
            const c1 = dst[shiftOffset + 1];
            scalar += c1 & 63 | (c0 & 31) << 6;
            dst[shiftOffset] = 192 | scalar >> 6 & 31;
            dst[shiftOffset + 1] = c1 & 192 | scalar & 63;
            step = 2;
          } else step = len;
        } else if (c0 < 240) {
          if (len >= 3) {
            const c1 = dst[shiftOffset + 1];
            const c2 = dst[shiftOffset + 2];
            scalar += c2 & 63 | (c1 & 63) << 6 | (c0 & 15) << 12;
            dst[shiftOffset] = 224 | scalar >> 12 & 15;
            dst[shiftOffset + 1] = c1 & 192 | scalar >> 6 & 63;
            dst[shiftOffset + 2] = c2 & 192 | scalar & 63;
            step = 3;
          } else step = len;
        } else if (c0 < 248) {
          if (len >= 4) {
            const c1 = dst[shiftOffset + 1];
            const c2 = dst[shiftOffset + 2];
            const c3 = dst[shiftOffset + 3];
            scalar += c3 & 63 | (c2 & 63) << 6 | (c1 & 63) << 12 | (c0 & 7) << 18;
            dst[shiftOffset] = 240 | scalar >> 18 & 7;
            dst[shiftOffset + 1] = c1 & 192 | scalar >> 12 & 63;
            dst[shiftOffset + 2] = c2 & 192 | scalar >> 6 & 63;
            dst[shiftOffset + 3] = c3 & 192 | scalar & 63;
            step = 4;
          } else step = len;
        }
        shiftOffset += step;
        len -= step;
        if (transformType === 21) len = 0;
      }
    }
    while (suffix !== suffixEnd) dst[offset++] = prefixSuffixStorage[suffix++];
    return offset - dstOffset;
  }
  function getNextKey(key, len) {
    let step = 1 << len - 1;
    while ((key & step) !== 0) step = step >> 1;
    return (key & step - 1) + step;
  }
  function replicateValue(table, offset, step, end, item) {
    let pos = end;
    while (pos > 0) {
      pos -= step;
      table[offset + pos] = item;
    }
  }
  function nextTableBitSize(count, len, rootBits) {
    let bits = len;
    let left = 1 << bits - rootBits;
    while (bits < 15) {
      left -= count[bits];
      if (left <= 0) break;
      bits++;
      left = left << 1;
    }
    return bits - rootBits;
  }
  function buildHuffmanTable(tableGroup, tableIdx, rootBits, codeLengths, codeLengthsSize) {
    const tableOffset = tableGroup[tableIdx];
    const sorted = _scratchSorted;
    const count = _scratchCount;
    const offset = _scratchOffset;
    count.fill(0);
    offset.fill(0);
    for (let sym = 0; sym < codeLengthsSize; ++sym) count[codeLengths[sym]]++;
    offset[1] = 0;
    for (let len = 1; len < 15; ++len) offset[len + 1] = offset[len] + count[len];
    for (let sym = 0; sym < codeLengthsSize; ++sym) if (codeLengths[sym] !== 0) sorted[offset[codeLengths[sym]]++] = sym;
    let tableBits = rootBits;
    let tableSize = 1 << tableBits;
    let totalSize = tableSize;
    if (offset[15] === 1) {
      tableGroup.fill(sorted[0], tableOffset, tableOffset + totalSize);
      return totalSize;
    }
    let key = 0;
    let symbol = 0;
    let step = 1;
    for (let len = 1; len <= rootBits; ++len) {
      step = step << 1;
      while (count[len] > 0) {
        replicateValue(tableGroup, tableOffset + key, step, tableSize, len << 16 | sorted[symbol++]);
        key = getNextKey(key, len);
        count[len]--;
      }
    }
    const mask = totalSize - 1;
    let low = -1;
    let currentOffset = tableOffset;
    step = 1;
    for (let len = rootBits + 1; len <= 15; ++len) {
      step = step << 1;
      while (count[len] > 0) {
        if ((key & mask) !== low) {
          currentOffset += tableSize;
          tableBits = nextTableBitSize(count, len, rootBits);
          tableSize = 1 << tableBits;
          totalSize += tableSize;
          low = key & mask;
          tableGroup[tableOffset + low] = tableBits + rootBits << 16 | currentOffset - tableOffset - low;
        }
        replicateValue(tableGroup, currentOffset + (key >> rootBits), step, tableSize, len - rootBits << 16 | sorted[symbol++]);
        key = getNextKey(key, len);
        count[len]--;
      }
    }
    return totalSize;
  }
  function readMoreInput(s) {
    if (s.endOfStreamReached !== 0) {
      if (halfAvailable(s) >= -2) return 0;
      return makeError(s, -16);
    }
    const readOffset = s.halfOffset << 1;
    let bytesInBuffer = 4096 - readOffset;
    s.byteBuffer.copyWithin(0, readOffset, 4096);
    s.halfOffset = 0;
    while (bytesInBuffer < 4096) {
      const spaceLeft = 4096 - bytesInBuffer;
      const len = readInput(s, s.byteBuffer, bytesInBuffer, spaceLeft);
      if (len < -1) return len;
      if (len <= 0) {
        s.endOfStreamReached = 1;
        s.tailBytes = bytesInBuffer;
        bytesInBuffer += 1;
        break;
      }
      bytesInBuffer += len;
    }
    bytesToNibbles(s, bytesInBuffer);
    return 0;
  }
  function checkHealth(s, endOfStream) {
    if (s.endOfStreamReached === 0) return 0;
    const byteOffset = (s.halfOffset << 1) + (s.bitOffset + 7 >> 3) - 4;
    if (byteOffset > s.tailBytes) return makeError(s, -13);
    if (endOfStream !== 0 && byteOffset !== s.tailBytes) return makeError(s, -17);
    return 0;
  }
  function readFewBits(s, n) {
    const v = s.accumulator32 >>> s.bitOffset & (1 << n) - 1;
    s.bitOffset += n;
    return v;
  }
  function readManyBits(s, n) {
    const low = readFewBits(s, 16);
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
    return low | readFewBits(s, n - 16) << 16;
  }
  function initBitReader(s) {
    s.byteBuffer = /* @__PURE__ */ new Int8Array(4160);
    s.accumulator32 = 0;
    if (IS_LITTLE_ENDIAN) s.shortBuffer = new Int16Array(s.byteBuffer.buffer, s.byteBuffer.byteOffset, 2080);
    else s.shortBuffer = /* @__PURE__ */ new Int16Array(2080);
    s.bitOffset = 32;
    s.halfOffset = 2048;
    s.endOfStreamReached = 0;
    return prepare(s);
  }
  function prepare(s) {
    if (s.halfOffset > 2030) {
      const result = readMoreInput(s);
      if (result !== 0) return result;
    }
    let health = checkHealth(s, 0);
    if (health !== 0) return health;
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
    s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
    s.bitOffset -= 16;
    return 0;
  }
  function reload(s) {
    if (s.bitOffset === 32) return prepare(s);
    return 0;
  }
  function jumpToByteBoundary(s) {
    const padding = 32 - s.bitOffset & 7;
    if (padding !== 0) {
      if (readFewBits(s, padding) !== 0) return makeError(s, -5);
    }
    return 0;
  }
  function halfAvailable(s) {
    let limit = 2048;
    if (s.endOfStreamReached !== 0) limit = s.tailBytes + 1 >> 1;
    return limit - s.halfOffset;
  }
  function copyRawBytes(s, data2, offset, length) {
    let pos = offset;
    let len = length;
    if ((s.bitOffset & 7) !== 0) return makeError(s, -30);
    while (s.bitOffset !== 32 && len !== 0) {
      data2[pos++] = s.accumulator32 >>> s.bitOffset;
      s.bitOffset += 8;
      len--;
    }
    if (len === 0) return 0;
    const copyNibbles = Math.min(halfAvailable(s), len >> 1);
    if (copyNibbles > 0) {
      const readOffset = s.halfOffset << 1;
      const delta = copyNibbles << 1;
      data2.set(s.byteBuffer.subarray(readOffset, readOffset + delta), pos);
      pos += delta;
      len -= delta;
      s.halfOffset += copyNibbles;
    }
    if (len === 0) return 0;
    if (halfAvailable(s) > 0) {
      if (s.bitOffset >= 16) {
        s.accumulator32 = s.shortBuffer[s.halfOffset++] << 16 | s.accumulator32 >>> 16;
        s.bitOffset -= 16;
      }
      while (len !== 0) {
        data2[pos++] = s.accumulator32 >>> s.bitOffset;
        s.bitOffset += 8;
        len--;
      }
      return checkHealth(s, 0);
    }
    while (len > 0) {
      const chunkLen = readInput(s, data2, pos, len);
      if (chunkLen < -1) return chunkLen;
      if (chunkLen <= 0) return makeError(s, -16);
      pos += chunkLen;
      len -= chunkLen;
    }
    return 0;
  }
  function bytesToNibbles(s, byteLen) {
    if (IS_LITTLE_ENDIAN) return;
    const halfLen = byteLen >> 1;
    const shortBuffer = s.shortBuffer;
    const byteBuffer = s.byteBuffer;
    for (let i = 0; i < halfLen; ++i) shortBuffer[i] = byteBuffer[i * 2] & 255 | (byteBuffer[i * 2 + 1] & 255) << 8;
  }
  var LOOKUP = /* @__PURE__ */ new Int32Array(2048);
  function unpackLookupTable(lookup, utfMap, utfRle) {
    for (let i = 0; i < 256; ++i) {
      lookup[i] = i & 63;
      lookup[512 + i] = i >> 2;
      lookup[1792 + i] = 2 + (i >> 6);
    }
    for (let i = 0; i < 128; ++i) lookup[1024 + i] = 4 * (utfMap.charCodeAt(i) - 32);
    for (let i = 0; i < 64; ++i) {
      lookup[1152 + i] = i & 1;
      lookup[1216 + i] = 2 + (i & 1);
    }
    let offset = 1280;
    for (let k = 0; k < 19; ++k) {
      const value = k & 3;
      const rep = utfRle.charCodeAt(k) - 32;
      for (let i = 0; i < rep; ++i) lookup[offset++] = value;
    }
    for (let i = 0; i < 16; ++i) {
      lookup[1792 + i] = 1;
      lookup[2032 + i] = 6;
    }
    lookup[1792] = 0;
    lookup[2047] = 7;
    for (let i = 0; i < 256; ++i) lookup[1536 + i] = lookup[1792 + i] << 3;
  }
  unpackLookupTable(LOOKUP, `         !!  !                  "#$##%#$&'##(#)#++++++++++((&*'##,---,---,-----,-----,-----&#'###.///.///./////./////./////&#'# `, "A/*  ':  & : $  \x81 @");
  var State = class {
    constructor() {
      this.ringBuffer = /* @__PURE__ */ new Uint8Array(0);
      this.contextModes = /* @__PURE__ */ new Int8Array(0);
      this.contextMap = /* @__PURE__ */ new Int8Array(0);
      this.distContextMap = /* @__PURE__ */ new Int8Array(0);
      this.distExtraBits = /* @__PURE__ */ new Int8Array(0);
      this.output = /* @__PURE__ */ new Uint8Array(0);
      this.byteBuffer = /* @__PURE__ */ new Int8Array(0);
      this.shortBuffer = /* @__PURE__ */ new Int16Array(0);
      this.rings = /* @__PURE__ */ new Int32Array(0);
      this.blockTrees = /* @__PURE__ */ new Int32Array(0);
      this.literalTreeGroup = /* @__PURE__ */ new Int32Array(0);
      this.commandTreeGroup = /* @__PURE__ */ new Int32Array(0);
      this.distanceTreeGroup = /* @__PURE__ */ new Int32Array(0);
      this.distOffset = /* @__PURE__ */ new Int32Array(0);
      this.contextTreeBase = /* @__PURE__ */ new Int32Array(64);
      this.runningState = 0;
      this.nextRunningState = 0;
      this.accumulator32 = 0;
      this.bitOffset = 0;
      this.halfOffset = 0;
      this.tailBytes = 0;
      this.endOfStreamReached = 0;
      this.metaBlockLength = 0;
      this.inputEnd = 0;
      this.isUncompressed = 0;
      this.isMetadata = 0;
      this.literalBlockLength = 0;
      this.numLiteralBlockTypes = 0;
      this.commandBlockLength = 0;
      this.numCommandBlockTypes = 0;
      this.distanceBlockLength = 0;
      this.numDistanceBlockTypes = 0;
      this.pos = 0;
      this.maxDistance = 0;
      this.distRbIdx = 0;
      this.trivialLiteralContext = 0;
      this.literalTreeIdx = 0;
      this.commandTreeIdx = 0;
      this.j = 0;
      this.insertLength = 0;
      this.contextMapSlice = 0;
      this.distContextMapSlice = 0;
      this.contextLookupOffset1 = 0;
      this.contextLookupOffset2 = 0;
      this.distanceCode = 0;
      this.numDirectDistanceCodes = 0;
      this.distancePostfixBits = 0;
      this.distance = 0;
      this.copyLength = 0;
      this.maxBackwardDistance = 0;
      this.maxRingBufferSize = 0;
      this.ringBufferSize = 0;
      this.expectedTotalSize = 0;
      this.outputOffset = 0;
      this.outputLength = 0;
      this.outputUsed = 0;
      this.ringBufferBytesWritten = 0;
      this.ringBufferBytesReady = 0;
      this.isEager = 0;
      this.isLargeWindow = 0;
      this.cdNumChunks = 0;
      this.cdTotalSize = 0;
      this.cdBrIndex = 0;
      this.cdBrOffset = 0;
      this.cdBrLength = 0;
      this.cdBrCopied = 0;
      this.cdChunks = new Array(0);
      this.cdChunkOffsets = /* @__PURE__ */ new Int32Array(0);
      this.cdBlockBits = 0;
      this.cdBlockMap = /* @__PURE__ */ new Int8Array(0);
      this.input = new InputStream(/* @__PURE__ */ new Int8Array(0));
      this.ringBuffer = /* @__PURE__ */ new Uint8Array(0);
      this.rings = /* @__PURE__ */ new Int32Array(10);
      this.rings[0] = 16;
      this.rings[1] = 15;
      this.rings[2] = 11;
      this.rings[3] = 4;
    }
  };
  var data = /* @__PURE__ */ new Int8Array(0);
  var offsets = /* @__PURE__ */ new Int32Array(32);
  var sizeBits = /* @__PURE__ */ new Int32Array(32);
  var dictionaryInitialized = false;
  function ensureDictionary() {
    if (dictionaryInitialized) return;
    dictionaryInitialized = true;
    const binary = atob(compressedDictionary);
    const compressed = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) compressed[i] = binary.charCodeAt(i);
    const dict = brotliDecode$1(compressed);
    setData(new Int8Array(dict.buffer, dict.byteOffset, dict.byteLength), new Int32Array([
      0,
      0,
      0,
      0,
      10,
      10,
      11,
      11,
      10,
      10,
      10,
      10,
      10,
      9,
      9,
      8,
      7,
      7,
      8,
      7,
      7,
      6,
      6,
      5,
      5
    ]));
  }
  function setData(newData, newSizeBits) {
    const dictionaryOffsets = offsets;
    const dictionarySizeBits = sizeBits;
    for (let i = 0; i < newSizeBits.length; ++i) dictionarySizeBits[i] = newSizeBits[i];
    let pos = 0;
    for (let i = 0; i < newSizeBits.length; ++i) {
      dictionaryOffsets[i] = pos;
      const bits = dictionarySizeBits[i];
      if (bits !== 0) pos += i << (bits & 31);
    }
    for (let i = newSizeBits.length; i < 32; ++i) dictionaryOffsets[i] = pos;
    data = newData;
  }
  var InputStream = class {
    constructor(data2) {
      this.data = /* @__PURE__ */ new Uint8Array(0);
      this.offset = 0;
      this.data = data2;
    }
  };
  function readInput(s, dst, offset, length) {
    if (s.input === null) return -1;
    const src = s.input;
    const end = Math.min(src.offset + length, src.data.length);
    const bytesRead = end - src.offset;
    dst.set(src.data.subarray(src.offset, end), offset);
    src.offset += bytesRead;
    return bytesRead;
  }
  function closeInput(s) {
    s.input = new InputStream(/* @__PURE__ */ new Int8Array(0));
  }
  function toUtf8Runes(src) {
    const n = src.length;
    const result = new Int32Array(n);
    for (let i = 0; i < n; ++i) result[i] = src.charCodeAt(i);
    return result;
  }
  function makeError(s, code) {
    if (code >= 0) return code;
    if (s.runningState >= 0) s.runningState = code;
    throw new Error("Brotli error code: " + code);
  }
  function peekDecodedSize(bytes) {
    let bitPos = 0;
    const readBits = (n) => {
      let val = 0;
      for (let i = 0; i < n; i++) {
        val |= (bytes[bitPos >> 3] >> (bitPos & 7) & 1) << i;
        bitPos++;
      }
      return val;
    };
    if (readBits(1) !== 0) {
      if (readBits(3) === 0) {
        if (readBits(3) === 1) {
          if (readBits(1) !== 0) return -1;
          readBits(6);
        }
      }
    }
    const inputEnd = readBits(1);
    if (inputEnd !== 0 && readBits(1) !== 0) return 0;
    const sizeNibbles = readBits(2) + 4;
    if (sizeNibbles === 7) return -1;
    let metaBlockLength = 0;
    for (let i = 0; i < sizeNibbles; i++) metaBlockLength |= readBits(4) << i * 4;
    metaBlockLength++;
    return inputEnd !== 0 ? metaBlockLength : -1;
  }
  function brotliDecode$1(bytes, options) {
    const s = new State();
    s.input = new InputStream(bytes);
    initState(s);
    if (options) {
      const customDictionary = options.customDictionary;
      if (customDictionary) attachDictionaryChunk(s, customDictionary);
    }
    const outputSize = options == null ? void 0 : options.outputSize;
    if (outputSize !== void 0 && outputSize > 0) {
      const result2 = new Uint8Array(outputSize);
      s.output = result2;
      s.outputOffset = 0;
      s.outputLength = outputSize;
      s.outputUsed = 0;
      decompress(s);
      close(s);
      closeInput(s);
      return result2;
    }
    let totalOutput = 0;
    let chunkSize = 16384;
    const chunks = [];
    const chunkSizes = [];
    while (true) {
      const chunk = new Uint8Array(chunkSize);
      chunks.push(chunk);
      chunkSizes.push(chunkSize);
      s.output = chunk;
      s.outputOffset = 0;
      s.outputLength = chunkSize;
      s.outputUsed = 0;
      decompress(s);
      totalOutput += s.outputUsed;
      if (s.outputUsed < chunkSize) break;
      if (chunkSize < 4194304) chunkSize *= 2;
    }
    close(s);
    closeInput(s);
    const result = new Uint8Array(totalOutput);
    let offset = 0;
    for (let i = 0; i < chunks.length; ++i) {
      const chunk = chunks[i];
      const sz = chunkSizes[i];
      const len = Math.min(totalOutput, offset + sz) - offset;
      if (len < sz) result.set(chunk.subarray(0, len), offset);
      else result.set(chunk, offset);
      offset += len;
    }
    return result;
  }
  function brotliDecode(buffer, options) {
    let output_size;
    let maxOutputSize;
    let customDictionary;
    if (typeof options === "number") output_size = options;
    else {
      maxOutputSize = options == null ? void 0 : options.maxOutputSize;
      const dict = options == null ? void 0 : options.customDictionary;
      if (dict) customDictionary = dict instanceof Uint8Array ? dict : new Uint8Array(dict.buffer, dict.byteOffset, dict.byteLength);
    }
    if (output_size === void 0) {
      const estimatedSize = peekDecodedSize(buffer);
      if (estimatedSize > 0) output_size = estimatedSize;
    }
    if (maxOutputSize !== void 0 && output_size !== void 0 && output_size > maxOutputSize) throw new Error(`Decompressed size ${output_size} exceeds limit ${maxOutputSize}`);
    const decoded = brotliDecode$1(buffer, {
      customDictionary,
      outputSize: output_size
    });
    if (maxOutputSize !== void 0 && decoded.length > maxOutputSize) throw new Error(`Decompressed size ${decoded.length} exceeds limit ${maxOutputSize}`);
    return decoded;
  }

  // node_modules/woff-lib/dist/index.js
  var __require2 = /* @__PURE__ */ ((x) => typeof __require !== "undefined" ? __require : typeof Proxy !== "undefined" ? new Proxy(x, { get: (a, b) => (typeof __require !== "undefined" ? __require : a)[b] }) : x)(function(x) {
    if (typeof __require !== "undefined") return __require.apply(this, arguments);
    throw Error('Calling `require` for "' + x + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
  });
  function loadNodeZlib() {
    var _a;
    try {
      if (typeof process === "undefined" || !((_a = process.versions) == null ? void 0 : _a.node)) return null;
      if (typeof process.getBuiltinModule === "function") return process.getBuiltinModule("node:zlib");
      return __require2("node:zlib");
    } catch {
      return null;
    }
  }
  var zlibDecompress = null;
  var browserDecompress = null;
  function tryLoadZlib$1() {
    const zlib = loadNodeZlib();
    if (zlib && typeof zlib.inflateSync === "function") return async (data2) => {
      const result = zlib.inflateSync(data2);
      return new Uint8Array(result.buffer, result.byteOffset, result.byteLength);
    };
    return null;
  }
  function tryLoadBrowserDeflate$1() {
    try {
      if (typeof DecompressionStream !== "undefined") {
        new DecompressionStream("deflate");
        return async (data2) => {
          const stream = new ReadableStream({ start(controller) {
            controller.enqueue(data2);
            controller.close();
          } }).pipeThrough(new DecompressionStream("deflate"));
          return new Uint8Array(await new Response(stream).arrayBuffer());
        };
      }
    } catch {
    }
    return null;
  }
  zlibDecompress = tryLoadZlib$1();
  browserDecompress = tryLoadBrowserDeflate$1();
  var zlibCompress = null;
  var browserCompress = null;
  function tryLoadZlib() {
    const zlib = loadNodeZlib();
    if (zlib && typeof zlib.deflateSync === "function") return async (data2, level) => {
      const result = zlib.deflateSync(data2, { level });
      return new Uint8Array(result.buffer, result.byteOffset, result.byteLength);
    };
    return null;
  }
  function tryLoadBrowserDeflate() {
    try {
      if (typeof CompressionStream !== "undefined") {
        new CompressionStream("deflate");
        return async (data2, _level) => {
          const stream = new ReadableStream({ start(controller) {
            controller.enqueue(data2);
            controller.close();
          } }).pipeThrough(new CompressionStream("deflate"));
          return new Uint8Array(await new Response(stream).arrayBuffer());
        };
      }
    } catch {
    }
    return null;
  }
  zlibCompress = tryLoadZlib();
  browserCompress = tryLoadBrowserDeflate();
  var nativeBrotli = null;
  var browserBrotli = null;
  function tryLoadNative() {
    const zlib = loadNodeZlib();
    if (zlib && typeof zlib.brotliDecompressSync === "function") return (buf) => {
      const result = zlib.brotliDecompressSync(buf);
      return new Uint8Array(result.buffer, result.byteOffset, result.byteLength);
    };
    return null;
  }
  function tryLoadBrowserBrotli() {
    try {
      if (typeof DecompressionStream !== "undefined") {
        new DecompressionStream("brotli");
        return async (buf) => {
          const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
          const decompressed = new Blob([arrayBuf]).stream().pipeThrough(new DecompressionStream("brotli"));
          return new Uint8Array(await new Response(decompressed).arrayBuffer());
        };
      }
    } catch {
    }
    return null;
  }
  nativeBrotli = tryLoadNative();
  browserBrotli = tryLoadBrowserBrotli();
  async function decompress2(data2) {
    if (nativeBrotli) return nativeBrotli(data2);
    if (browserBrotli) return browserBrotli(data2);
    return brotliDecode(data2);
  }
  var Buffer$1 = class {
    constructor(data2, offset = 0, length) {
      this.pos = 0;
      if (data2 instanceof Uint8Array) {
        const len = length != null ? length : data2.byteLength - offset;
        this.u8 = data2.subarray(offset, offset + len);
      } else {
        const len = length != null ? length : data2.byteLength - offset;
        this.u8 = new Uint8Array(data2, offset, len);
      }
    }
    get offset() {
      return this.pos;
    }
    get length() {
      return this.u8.byteLength;
    }
    get remaining() {
      return this.u8.byteLength - this.pos;
    }
    skip(n) {
      if (this.pos + n > this.u8.byteLength || this.pos + n < this.pos) return false;
      this.pos += n;
      return true;
    }
    seek(offset) {
      if (offset > this.u8.byteLength || offset < 0) return false;
      this.pos = offset;
      return true;
    }
    readU8() {
      if (this.pos + 1 > this.u8.byteLength) return null;
      return this.u8[this.pos++];
    }
    readU16() {
      if (this.pos + 2 > this.u8.byteLength) return null;
      const idx = this.pos;
      this.pos = idx + 2;
      return this.u8[idx] << 8 | this.u8[idx + 1];
    }
    readS16() {
      if (this.pos + 2 > this.u8.byteLength) return null;
      const idx = this.pos;
      this.pos = idx + 2;
      const val = this.u8[idx] << 8 | this.u8[idx + 1];
      return (val & 32768) !== 0 ? val - 65536 : val;
    }
    readU32() {
      if (this.pos + 4 > this.u8.byteLength) return null;
      const idx = this.pos;
      this.pos = idx + 4;
      return this.u8[idx] * 16777216 + (this.u8[idx + 1] << 16 | this.u8[idx + 2] << 8 | this.u8[idx + 3]) >>> 0;
    }
    readBytes(n) {
      if (this.pos + n > this.u8.byteLength || n < 0) return null;
      const result = this.u8.subarray(this.pos, this.pos + n);
      this.pos += n;
      return result;
    }
    subarray(offset, length) {
      if (offset + length > this.u8.byteLength || offset < 0 || length < 0) return null;
      return this.u8.subarray(offset, offset + length);
    }
  };
  var FLAG_REPEAT$1 = 8;
  var FLAG_OVERLAP_SIMPLE$1 = 64;
  var TRIPLET_META = /* @__PURE__ */ new Int32Array(128);
  var TRIPLET_X_BASE = /* @__PURE__ */ new Uint16Array(128);
  var TRIPLET_Y_BASE = /* @__PURE__ */ new Uint16Array(128);
  var TRIPLET_X_MASK = /* @__PURE__ */ new Uint16Array(128);
  var TRIPLET_Y_MASK = /* @__PURE__ */ new Uint16Array(128);
  for (let f = 0; f < 128; f++) {
    let nBytes;
    let xShift = 0;
    let yShift = 0;
    let xBase = 0;
    let yBase = 0;
    let xMask = 0;
    let yMask = 0;
    let xNeg = (f & 1) === 0 ? 1 : 0;
    let yNeg = (f & 2) === 0 ? 1 : 0;
    if (f < 10) {
      nBytes = 1;
      yShift = 24;
      yMask = 255;
      yBase = (f & 14) << 7;
      yNeg = xNeg;
      xNeg = 0;
    } else if (f < 20) {
      nBytes = 1;
      xShift = 24;
      xMask = 255;
      xBase = (f - 10 & 14) << 7;
      yNeg = 0;
    } else if (f < 84) {
      const b0 = f - 20;
      nBytes = 1;
      xShift = 28;
      xMask = 15;
      xBase = 1 + (b0 & 48);
      yShift = 24;
      yMask = 15;
      yBase = 1 + ((b0 & 12) << 2);
    } else if (f < 120) {
      const idx = f - 84;
      nBytes = 2;
      xShift = 24;
      xMask = 255;
      xBase = 1 + ((idx / 12 | 0) << 8);
      yShift = 16;
      yMask = 255;
      yBase = 1 + (idx % 12 >> 2 << 8);
    } else if (f < 124) {
      nBytes = 3;
      xShift = 20;
      xMask = 4095;
      yShift = 8;
      yMask = 4095;
    } else {
      nBytes = 4;
      xShift = 16;
      xMask = 65535;
      yMask = 65535;
    }
    TRIPLET_META[f] = nBytes | xShift << 3 | yShift << 8 | xNeg << 24 | yNeg << 25;
    TRIPLET_X_BASE[f] = xBase;
    TRIPLET_Y_BASE[f] = yBase;
    TRIPLET_X_MASK[f] = xMask;
    TRIPLET_Y_MASK[f] = yMask;
  }
  var SMALL_COPY$1 = 48;
  function copyBytes$1(dst, dstPos, src, srcPos, n) {
    if (n < SMALL_COPY$1) for (let i = 0; i < n; i++) dst[dstPos + i] = src[srcPos + i];
    else dst.set(src.subarray(srcPos, srcPos + n), dstPos);
  }
  function readU32(data2, p) {
    return data2[p] * 16777216 + (data2[p + 1] << 16 | data2[p + 2] << 8 | data2[p + 3]);
  }
  function grow$1(out, needed) {
    const next = new Uint8Array(Math.max(needed, out.byteLength * 2));
    next.set(out);
    return next;
  }
  function reconstructGlyf(data2, srcOffset, srcLength, out, outStart) {
    if (srcLength < 36) throw new Error("Stream overflow");
    const optionFlags = data2[srcOffset + 2] << 8 | data2[srcOffset + 3];
    const numGlyphs = data2[srcOffset + 4] << 8 | data2[srcOffset + 5];
    const indexFormat = data2[srcOffset + 6] << 8 | data2[srcOffset + 7];
    let nContourPos = srcOffset + 36;
    const nContourEnd = nContourPos + readU32(data2, srcOffset + 8);
    let nPointsPos = nContourEnd;
    const nPointsEnd = nPointsPos + readU32(data2, srcOffset + 12);
    let flagPos = nPointsEnd;
    const flagEnd = flagPos + readU32(data2, srcOffset + 16);
    let glyphPos = flagEnd;
    const glyphEnd = glyphPos + readU32(data2, srcOffset + 20);
    let compositePos = glyphEnd;
    const compositeEnd = compositePos + readU32(data2, srcOffset + 24);
    const bboxStart = compositeEnd;
    const bboxEnd = bboxStart + readU32(data2, srcOffset + 28);
    let instructionPos = bboxEnd;
    const instructionEnd = instructionPos + readU32(data2, srcOffset + 32);
    const hasOverlapBitmap = (optionFlags & 1) !== 0;
    const overlapStart = instructionEnd;
    if (instructionEnd + (hasOverlapBitmap ? numGlyphs + 7 >> 3 : 0) > srcOffset + srcLength) throw new Error("Stream overflow");
    if (nContourPos + numGlyphs * 2 > nContourEnd) throw new Error("Stream overflow");
    let bboxPos = bboxStart + (numGlyphs + 31 >> 5 << 2);
    if (bboxPos > bboxEnd) throw new Error("Stream overflow");
    const locaValues = new Uint32Array(numGlyphs + 1);
    const xMins = new Int16Array(numGlyphs);
    let flagsScratch = /* @__PURE__ */ new Uint8Array(1024);
    let xScratch = /* @__PURE__ */ new Uint8Array(1024);
    let yScratch = /* @__PURE__ */ new Uint8Array(1024);
    let o = outStart;
    for (let glyphId = 0; glyphId < numGlyphs; glyphId++) {
      locaValues[glyphId] = o - outStart;
      const nContours = (data2[nContourPos] << 8 | data2[nContourPos + 1]) << 16 >> 16;
      nContourPos += 2;
      const bit = 128 >> (glyphId & 7);
      const haveBbox = (data2[bboxStart + (glyphId >> 3)] & bit) !== 0;
      if (nContours === 0) {
        if (haveBbox) throw new Error(`Empty glyph ${glyphId} has bbox`);
        continue;
      }
      if (nContours === -1) {
        if (!haveBbox) throw new Error(`Composite glyph ${glyphId} missing bbox`);
        const compositeStart = compositePos;
        let haveInstructions = false;
        let flags = 32;
        while (flags & 32) {
          if (compositePos + 2 > compositeEnd) throw new Error("Stream overflow");
          flags = data2[compositePos] << 8 | data2[compositePos + 1];
          if (flags & 256) haveInstructions = true;
          let size = flags & 1 ? 8 : 6;
          if (flags & 8) size += 2;
          else if (flags & 64) size += 4;
          else if (flags & 128) size += 8;
          compositePos += size;
        }
        if (compositePos > compositeEnd) throw new Error("Stream overflow");
        const compositeLength = compositePos - compositeStart;
        let instructionSize2 = 0;
        if (haveInstructions) {
          instructionSize2 = data2[glyphPos++];
          if (instructionSize2 >= 253) {
            if (instructionSize2 === 253) {
              instructionSize2 = data2[glyphPos] << 8 | data2[glyphPos + 1];
              glyphPos += 2;
            } else if (instructionSize2 === 255) instructionSize2 = 253 + data2[glyphPos++];
            else instructionSize2 = 506 + data2[glyphPos++];
          }
          if (glyphPos > glyphEnd) throw new Error("Stream overflow");
          if (instructionPos + instructionSize2 > instructionEnd) throw new Error("Stream overflow");
        }
        if (bboxPos + 8 > bboxEnd) throw new Error("Stream overflow");
        const glyphSize2 = 10 + compositeLength + (haveInstructions ? 2 + instructionSize2 : 0);
        if (o + glyphSize2 + 3 > out.byteLength) out = grow$1(out, o + glyphSize2 + 3);
        out[o] = 255;
        out[o + 1] = 255;
        for (let i = 0; i < 8; i++) out[o + 2 + i] = data2[bboxPos + i];
        xMins[glyphId] = (data2[bboxPos] << 8 | data2[bboxPos + 1]) << 16 >> 16;
        bboxPos += 8;
        copyBytes$1(out, o + 10, data2, compositeStart, compositeLength);
        if (haveInstructions) {
          const w2 = o + 10 + compositeLength;
          out[w2] = instructionSize2 >> 8;
          out[w2 + 1] = instructionSize2;
          copyBytes$1(out, w2 + 2, data2, instructionPos, instructionSize2);
          instructionPos += instructionSize2;
        }
        o = o + glyphSize2 + 3 & -4;
        continue;
      }
      if (nContours < 0) throw new Error(`Invalid nContours for glyph ${glyphId}`);
      if (o + 12 + 2 * nContours > out.byteLength) out = grow$1(out, o + 12 + 2 * nContours);
      let w = o + 10;
      let totalPoints = 0;
      for (let i = 0; i < nContours; i++) {
        let n = data2[nPointsPos++];
        if (n >= 253) {
          if (n === 253) {
            n = data2[nPointsPos] << 8 | data2[nPointsPos + 1];
            nPointsPos += 2;
          } else if (n === 255) n = 253 + data2[nPointsPos++];
          else n = 506 + data2[nPointsPos++];
        }
        totalPoints += n;
        const endPoint = totalPoints - 1;
        out[w] = endPoint >> 8;
        out[w + 1] = endPoint;
        w += 2;
      }
      if (nPointsPos > nPointsEnd) throw new Error("Stream overflow");
      if (flagPos + totalPoints > flagEnd) throw new Error("Stream overflow");
      const scratchSize = totalPoints * 2 + 2;
      if (scratchSize > flagsScratch.length) {
        flagsScratch = new Uint8Array(scratchSize * 2);
        xScratch = new Uint8Array(scratchSize * 2);
        yScratch = new Uint8Array(scratchSize * 2);
      }
      let flagsLen = 0;
      let xLen = 0;
      let yLen = 0;
      let x = 0;
      let y = 0;
      let xMin = 0;
      let yMin = 0;
      let xMax = 0;
      let yMax = 0;
      if (totalPoints > 0) {
        xMin = yMin = 2147483647;
        xMax = yMax = -2147483648;
      }
      let lastFlag = -1;
      let repeatCount = 0;
      let overlap = hasOverlapBitmap && (data2[overlapStart + (glyphId >> 3)] & bit) !== 0 ? FLAG_OVERLAP_SIMPLE$1 : 0;
      const flagStop = flagPos + totalPoints;
      while (flagPos < flagStop) {
        const flag = data2[flagPos++];
        const f = flag & 127;
        const meta = TRIPLET_META[f];
        const v = data2[glyphPos] << 24 | data2[glyphPos + 1] << 16 | data2[glyphPos + 2] << 8 | data2[glyphPos + 3];
        glyphPos += meta & 7;
        const absX = TRIPLET_X_BASE[f] + (v >>> (meta >> 3 & 31) & TRIPLET_X_MASK[f]);
        const absY = TRIPLET_Y_BASE[f] + (v >>> (meta >> 8 & 31) & TRIPLET_Y_MASK[f]);
        const xSign = meta << 7 >> 31;
        const ySign = meta << 6 >> 31;
        const dx = (absX ^ xSign) - xSign;
        const dy = (absY ^ ySign) - ySign;
        x += dx;
        y += dy;
        if (x < xMin) xMin = x;
        if (x > xMax) xMax = x;
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
        const xNonZero = -absX >>> 31;
        const xLong = 255 - absX >>> 31;
        const xLongMask = -xLong;
        xScratch[xLen] = absX & ~xLongMask | dx >> 8 & xLongMask;
        xScratch[xLen + 1] = dx;
        xLen += xNonZero + xLong;
        const xShort = xNonZero ^ xLong;
        const xSame = xNonZero ^ 1 | xShort & -dx >>> 31;
        const yNonZero = -absY >>> 31;
        const yLong = 255 - absY >>> 31;
        const yLongMask = -yLong;
        yScratch[yLen] = absY & ~yLongMask | dy >> 8 & yLongMask;
        yScratch[yLen + 1] = dy;
        yLen += yNonZero + yLong;
        const yShort = yNonZero ^ yLong;
        const ySame = yNonZero ^ 1 | yShort & -dy >>> 31;
        const outFlag = flag >> 7 ^ 1 | xShort << 1 | yShort << 2 | xSame << 4 | ySame << 5 | overlap;
        overlap = 0;
        if (outFlag === lastFlag && repeatCount < 255) {
          flagsScratch[flagsLen - 1] |= FLAG_REPEAT$1;
          repeatCount++;
        } else {
          if (repeatCount > 0) {
            flagsScratch[flagsLen++] = repeatCount;
            repeatCount = 0;
          }
          flagsScratch[flagsLen++] = outFlag;
          lastFlag = outFlag;
        }
      }
      if (repeatCount > 0) flagsScratch[flagsLen++] = repeatCount;
      let instructionSize = data2[glyphPos++];
      if (instructionSize >= 253) {
        if (instructionSize === 253) {
          instructionSize = data2[glyphPos] << 8 | data2[glyphPos + 1];
          glyphPos += 2;
        } else if (instructionSize === 255) instructionSize = 253 + data2[glyphPos++];
        else instructionSize = 506 + data2[glyphPos++];
      }
      if (glyphPos > glyphEnd) throw new Error("Stream overflow");
      if (instructionPos + instructionSize > instructionEnd) throw new Error("Stream overflow");
      const glyphSize = 12 + 2 * nContours + instructionSize + flagsLen + xLen + yLen;
      if (o + glyphSize + 3 > out.byteLength) out = grow$1(out, o + glyphSize + 3);
      out[o] = nContours >> 8;
      out[o + 1] = nContours;
      if (haveBbox) {
        if (bboxPos + 8 > bboxEnd) throw new Error("Stream overflow");
        for (let i = 0; i < 8; i++) out[o + 2 + i] = data2[bboxPos + i];
        xMin = (data2[bboxPos] << 8 | data2[bboxPos + 1]) << 16 >> 16;
        bboxPos += 8;
      } else {
        out[o + 2] = xMin >> 8;
        out[o + 3] = xMin;
        out[o + 4] = yMin >> 8;
        out[o + 5] = yMin;
        out[o + 6] = xMax >> 8;
        out[o + 7] = xMax;
        out[o + 8] = yMax >> 8;
        out[o + 9] = yMax;
      }
      xMins[glyphId] = xMin;
      out[w] = instructionSize >> 8;
      out[w + 1] = instructionSize;
      w += 2;
      copyBytes$1(out, w, data2, instructionPos, instructionSize);
      instructionPos += instructionSize;
      w += instructionSize;
      copyBytes$1(out, w, flagsScratch, 0, flagsLen);
      w += flagsLen;
      copyBytes$1(out, w, xScratch, 0, xLen);
      w += xLen;
      copyBytes$1(out, w, yScratch, 0, yLen);
      o = o + glyphSize + 3 & -4;
    }
    const glyfLength = o - outStart;
    locaValues[numGlyphs] = glyfLength;
    const locaData = new Uint8Array((numGlyphs + 1) * (indexFormat ? 4 : 2));
    if (indexFormat) for (let i = 0, p = 0; i <= numGlyphs; i++, p += 4) {
      const v = locaValues[i];
      locaData[p] = v >>> 24;
      locaData[p + 1] = v >>> 16;
      locaData[p + 2] = v >>> 8;
      locaData[p + 3] = v;
    }
    else for (let i = 0, p = 0; i <= numGlyphs; i++, p += 2) {
      const v = locaValues[i] >> 1;
      locaData[p] = v >> 8;
      locaData[p + 1] = v;
    }
    return {
      out,
      glyfLength,
      locaData,
      numGlyphs,
      indexFormat,
      xMins
    };
  }
  function reconstructHmtx(data2, srcOffset, srcLength, numGlyphs, numHMetrics, xMins) {
    if (srcLength < 1) throw new Error("Stream overflow");
    if (numHMetrics > numGlyphs) throw new Error("Invalid hmtx: numHMetrics exceeds numGlyphs");
    const flags = data2[srcOffset];
    const hasProportionalLsbs = (flags & 1) === 0;
    const hasMonospaceLsbs = (flags & 2) === 0;
    const numMonospace = numGlyphs - numHMetrics;
    let advancePos = srcOffset + 1;
    let lsbPos = advancePos + numHMetrics * 2;
    if (1 + numHMetrics * 2 + (hasProportionalLsbs ? numHMetrics * 2 : 0) + (hasMonospaceLsbs ? numMonospace * 2 : 0) > srcLength) throw new Error("Stream overflow");
    const output = new Uint8Array(numHMetrics * 4 + numMonospace * 2);
    let o = 0;
    for (let i = 0; i < numHMetrics; i++) {
      output[o] = data2[advancePos];
      output[o + 1] = data2[advancePos + 1];
      advancePos += 2;
      if (hasProportionalLsbs) {
        output[o + 2] = data2[lsbPos];
        output[o + 3] = data2[lsbPos + 1];
        lsbPos += 2;
      } else {
        const lsb = xMins[i];
        output[o + 2] = lsb >> 8;
        output[o + 3] = lsb;
      }
      o += 4;
    }
    for (let i = numHMetrics; i < numGlyphs; i++) {
      if (hasMonospaceLsbs) {
        output[o] = data2[lsbPos];
        output[o + 1] = data2[lsbPos + 1];
        lsbPos += 2;
      } else {
        const lsb = xMins[i];
        output[o] = lsb >> 8;
        output[o + 1] = lsb;
      }
      o += 2;
    }
    return output;
  }
  var KNOWN_TAGS = [
    1668112752,
    1751474532,
    1751672161,
    1752003704,
    1835104368,
    1851878757,
    1330851634,
    1886352244,
    1668707360,
    1718642541,
    1735162214,
    1819239265,
    1886545264,
    1128678944,
    1448038983,
    1161970772,
    1161972803,
    1734439792,
    1751412088,
    1801810542,
    1280594760,
    1346587732,
    1447316824,
    1986553185,
    1986884728,
    1111577413,
    1195656518,
    1196445523,
    1196643650,
    1161974595,
    1246975046,
    1296127048,
    1128416340,
    1128418371,
    1129270354,
    1129333068,
    1398163232,
    1935829368,
    1633906292,
    1635148146,
    1650745716,
    1651273571,
    1651731566,
    1668702578,
    1717859171,
    1717920116,
    1718449272,
    1719034226,
    1735811442,
    1752396921,
    1786082164,
    1818452338,
    1836020340,
    1836020344,
    1869636196,
    1886547824,
    1953653099,
    1516335206,
    1399417958,
    1198285172,
    1198288739,
    1181049204,
    1399417964
  ];
  var TAG_GLYF = 1735162214;
  var TAG_LOCA = 1819239265;
  var TAG_HHEA = 1751672161;
  var TAG_HEAD = 1751474532;
  function tagToString(tag) {
    return String.fromCharCode(tag >> 24 & 255, tag >> 16 & 255, tag >> 8 & 255, tag & 255);
  }
  function read255UShort(buf) {
    const code = buf.readU8();
    if (code === null) return null;
    if (code === 253) return buf.readU16();
    else if (code === 255) {
      const next = buf.readU8();
      if (next === null) return null;
      return 253 + next;
    } else if (code === 254) {
      const next = buf.readU8();
      if (next === null) return null;
      return 506 + next;
    }
    return code;
  }
  function readBase128(buf) {
    let result = 0;
    for (let i = 0; i < 5; i++) {
      const code = buf.readU8();
      if (code === null) return null;
      if (i === 0 && code === 128) return null;
      if ((result & 4261412864) !== 0) return null;
      result = result << 7 | code & 127;
      if ((code & 128) === 0) return result;
    }
    return null;
  }
  function computeChecksum(data2, offset, length) {
    const view = new DataView(data2.buffer, data2.byteOffset, data2.byteLength);
    const end = offset + length;
    const alignedEnd = offset + (length & -4);
    let i = offset;
    const end16 = offset + (length & -16);
    let s0 = 0;
    let s1 = 0;
    let s2 = 0;
    let s3 = 0;
    for (; i < end16; i += 16) {
      s0 = s0 + view.getInt32(i) | 0;
      s1 = s1 + view.getInt32(i + 4) | 0;
      s2 = s2 + view.getInt32(i + 8) | 0;
      s3 = s3 + view.getInt32(i + 12) | 0;
    }
    let sum = (s0 + s1 | 0) + (s2 + s3 | 0) | 0;
    for (; i < alignedEnd; i += 4) sum = sum + view.getInt32(i) | 0;
    if (end > alignedEnd) {
      let last = 0;
      for (let j = alignedEnd; j < end; j++) last = last << 8 | data2[j];
      last <<= (4 - (end - alignedEnd)) * 8;
      sum = sum + last | 0;
    }
    return sum >>> 0;
  }
  function pad4(n) {
    return n + 3 & -4;
  }
  var SFNT_HEADER_SIZE$1 = 12;
  var SFNT_ENTRY_SIZE$1 = 16;
  async function woff2Decode(data2) {
    var _a;
    const input = data2 instanceof Uint8Array ? data2 : new Uint8Array(data2);
    const header = readHeader(new Buffer$1(input), input.byteLength);
    if (!header) throw new Error("Failed to read WOFF2 header");
    const decompressed = await decompress2(input.subarray(header.compressedOffset, header.compressedOffset + header.compressedLength));
    if (!decompressed || decompressed.byteLength !== header.uncompressedSize) throw new Error(`Brotli decompression failed: expected ${header.uncompressedSize} bytes, got ${(_a = decompressed == null ? void 0 : decompressed.byteLength) != null ? _a : 0}`);
    const firstTableOffset = computeOffsetToFirstTable(header);
    let outputSize = firstTableOffset;
    for (const table of header.tables) outputSize += pad4(table.origLength);
    const outData = new Uint8Array(outputSize);
    const out = {
      data: outData,
      view: new DataView(outData.buffer)
    };
    const fontInfos = writeHeaders(header, out.data, out.view);
    const writtenTables = /* @__PURE__ */ new Map();
    let end = firstTableOffset;
    if (header.ttcFonts.length > 0) for (let i = 0; i < header.ttcFonts.length; i++) end = reconstructFont(decompressed, header, i, fontInfos[i], out, writtenTables, end);
    else end = reconstructFont(decompressed, header, 0, fontInfos[0], out, writtenTables, end);
    return end === out.data.byteLength ? out.data : out.data.slice(0, end);
  }
  function ensureOutput(out, size) {
    if (size <= out.data.byteLength) return;
    const data2 = new Uint8Array(Math.max(size, out.data.byteLength * 2));
    data2.set(out.data);
    out.data = data2;
    out.view = new DataView(data2.buffer);
  }
  function readHeader(buf, totalLength) {
    var _a;
    if (buf.readU32() !== 2001684018) return null;
    const flavor = buf.readU32();
    if (flavor === null) return null;
    const length = buf.readU32();
    if (length === null || length !== totalLength) return null;
    const numTables = buf.readU16();
    if (numTables === null || numTables === 0) return null;
    if (!buf.skip(2)) return null;
    if (!buf.skip(4)) return null;
    const compressedLength = buf.readU32();
    if (compressedLength === null) return null;
    if (!buf.skip(4)) return null;
    const metaOffset = buf.readU32();
    const metaLength = buf.readU32();
    const metaOrigLength = buf.readU32();
    if (metaOffset === null || metaLength === null || metaOrigLength === null) return null;
    if (metaOffset !== 0) {
      if (metaOffset >= totalLength || totalLength - metaOffset < metaLength) return null;
    }
    const privOffset = buf.readU32();
    const privLength = buf.readU32();
    if (privOffset === null || privLength === null) return null;
    if (privOffset !== 0) {
      if (privOffset >= totalLength || totalLength - privOffset < privLength) return null;
    }
    const tables = readTableDirectory(buf, numTables);
    if (!tables) return null;
    const lastTable = tables[tables.length - 1];
    const uncompressedSize = lastTable.srcOffset + lastTable.srcLength;
    let headerVersion = 0;
    const ttcFonts = [];
    if (flavor === 1953784678) {
      headerVersion = (_a = buf.readU32()) != null ? _a : 0;
      if (headerVersion !== 65536 && headerVersion !== 131072) return null;
      const numFonts = read255UShort(buf);
      if (numFonts === null || numFonts === 0) return null;
      for (let i = 0; i < numFonts; i++) {
        const fontNumTables = read255UShort(buf);
        if (fontNumTables === null || fontNumTables === 0) return null;
        const fontFlavor = buf.readU32();
        if (fontFlavor === null) return null;
        const tableIndices = [];
        for (let j = 0; j < fontNumTables; j++) {
          const idx = read255UShort(buf);
          if (idx === null || idx >= tables.length) return null;
          tableIndices.push(idx);
        }
        ttcFonts.push({
          flavor: fontFlavor,
          dstOffset: 0,
          headerChecksum: 0,
          tableIndices
        });
      }
    }
    return {
      flavor,
      headerVersion,
      numTables,
      compressedOffset: buf.offset,
      compressedLength,
      uncompressedSize,
      tables,
      ttcFonts
    };
  }
  function readTableDirectory(buf, numTables) {
    var _a, _b;
    const tables = [];
    let srcOffset = 0;
    for (let i = 0; i < numTables; i++) {
      const flagByte = buf.readU8();
      if (flagByte === null) return null;
      let tag;
      if ((flagByte & 63) === 63) {
        tag = (_a = buf.readU32()) != null ? _a : 0;
        if (tag === 0) return null;
      } else tag = KNOWN_TAGS[flagByte & 63];
      const xformVersion = flagByte >> 6 & 3;
      let flags = 0;
      if (tag === 1735162214 || tag === 1819239265) {
        if (xformVersion === 0) flags |= 32;
      } else if (xformVersion !== 0) flags |= 32;
      flags |= xformVersion;
      const origLength = readBase128(buf);
      if (origLength === null) return null;
      let transformLength = origLength;
      if ((flags & 32) !== 0) {
        transformLength = (_b = readBase128(buf)) != null ? _b : 0;
        if (transformLength === 0 && tag !== 1819239265) return null;
        if (tag === 1819239265 && transformLength !== 0) return null;
      }
      tables.push({
        tag,
        flags,
        origLength,
        transformLength,
        srcOffset,
        srcLength: transformLength,
        dstOffset: 0,
        dstLength: origLength,
        key: `${tag}:${srcOffset}`
      });
      srcOffset += transformLength;
    }
    return tables;
  }
  function computeOffsetToFirstTable(header) {
    if (header.ttcFonts.length === 0) return SFNT_HEADER_SIZE$1 + SFNT_ENTRY_SIZE$1 * header.numTables;
    let offset = 12;
    offset += 4 * header.ttcFonts.length;
    if (header.headerVersion === 131072) offset += 12;
    for (const ttcFont of header.ttcFonts) {
      offset += SFNT_HEADER_SIZE$1;
      offset += SFNT_ENTRY_SIZE$1 * ttcFont.tableIndices.length;
    }
    return offset;
  }
  function writeHeaders(header, output, outView) {
    const fontInfos = [];
    let offset = 0;
    if (header.ttcFonts.length > 0) {
      outView.setUint32(offset, header.flavor);
      offset += 4;
      outView.setUint32(offset, header.headerVersion);
      offset += 4;
      outView.setUint32(offset, header.ttcFonts.length);
      offset += 4;
      const offsetTableStart = offset;
      offset += 4 * header.ttcFonts.length;
      if (header.headerVersion === 131072) offset += 12;
      for (let i = 0; i < header.ttcFonts.length; i++) {
        const ttcFont = header.ttcFonts[i];
        outView.setUint32(offsetTableStart + i * 4, offset);
        ttcFont.dstOffset = offset;
        const numTables = ttcFont.tableIndices.length;
        offset = writeOffsetTable(outView, offset, ttcFont.flavor, numTables);
        const sortedIndices = [...ttcFont.tableIndices].sort((a, b) => header.tables[a].tag - header.tables[b].tag);
        const tableEntryByTag = /* @__PURE__ */ new Map();
        for (const tableIdx of sortedIndices) {
          const table = header.tables[tableIdx];
          tableEntryByTag.set(table.tag, offset);
          offset = writeTableEntry(outView, offset, table.tag);
        }
        ttcFont.tableIndices = sortedIndices;
        ttcFont.headerChecksum = computeChecksum(output, ttcFont.dstOffset, offset - ttcFont.dstOffset);
        fontInfos.push({
          numGlyphs: 0,
          indexFormat: 0,
          numHMetrics: 0,
          xMins: /* @__PURE__ */ new Int16Array(0),
          tableEntryByTag
        });
      }
    } else {
      offset = writeOffsetTable(outView, offset, header.flavor, header.numTables);
      const sortedTables = [...header.tables].sort((a, b) => a.tag - b.tag);
      const tableEntryByTag = /* @__PURE__ */ new Map();
      for (const table of sortedTables) {
        tableEntryByTag.set(table.tag, offset);
        offset = writeTableEntry(outView, offset, table.tag);
      }
      fontInfos.push({
        numGlyphs: 0,
        indexFormat: 0,
        numHMetrics: 0,
        xMins: /* @__PURE__ */ new Int16Array(0),
        tableEntryByTag
      });
    }
    return fontInfos;
  }
  function writeOffsetTable(view, offset, flavor, numTables) {
    view.setUint32(offset, flavor);
    view.setUint16(offset + 4, numTables);
    let maxPow2 = 0;
    while (1 << maxPow2 + 1 <= numTables) maxPow2++;
    const searchRange = (1 << maxPow2) * 16;
    view.setUint16(offset + 6, searchRange);
    view.setUint16(offset + 8, maxPow2);
    view.setUint16(offset + 10, numTables * 16 - searchRange);
    return offset + SFNT_HEADER_SIZE$1;
  }
  function writeTableEntry(view, offset, tag) {
    view.setUint32(offset, tag);
    view.setUint32(offset + 4, 0);
    view.setUint32(offset + 8, 0);
    view.setUint32(offset + 12, 0);
    return offset + SFNT_ENTRY_SIZE$1;
  }
  function reconstructFont(decompressed, header, fontIndex, fontInfo, out, writtenTables, dstOffset) {
    const sortedTables = [...header.ttcFonts.length > 0 ? header.ttcFonts[fontIndex].tableIndices.map((i) => header.tables[i]) : header.tables].sort((a, b) => a.tag - b.tag);
    const glyfTable = sortedTables.find((t) => t.tag === TAG_GLYF);
    const locaTable = sortedTables.find((t) => t.tag === TAG_LOCA);
    const hheaTable = sortedTables.find((t) => t.tag === TAG_HHEA);
    if (hheaTable && hheaTable.srcLength >= 36) {
      const p = hheaTable.srcOffset + 34;
      fontInfo.numHMetrics = decompressed[p] << 8 | decompressed[p + 1];
    }
    const isTTC = header.ttcFonts.length > 0;
    let fontChecksum = isTTC ? header.ttcFonts[fontIndex].headerChecksum : 0;
    const commit = (table, entryOffset, length) => {
      const checksum = computeChecksum(out.data, dstOffset, length);
      updateTableEntry(out.view, entryOffset, checksum, dstOffset, length);
      fontChecksum = fontChecksum + checksum >>> 0;
      if (isTTC) fontChecksum = fontChecksum + computeTableEntryChecksum(checksum, dstOffset, length) >>> 0;
      writtenTables.set(table.key, {
        dstOffset,
        dstLength: length,
        checksum
      });
      table.dstOffset = dstOffset;
      table.dstLength = length;
      dstOffset += pad4(length);
    };
    for (const table of sortedTables) {
      const entryOffset = fontInfo.tableEntryByTag.get(table.tag);
      if (entryOffset === void 0) continue;
      const existing = writtenTables.get(table.key);
      if (existing) {
        updateTableEntry(out.view, entryOffset, existing.checksum, existing.dstOffset, existing.dstLength);
        if (isTTC) {
          fontChecksum = fontChecksum + existing.checksum >>> 0;
          fontChecksum = fontChecksum + computeTableEntryChecksum(existing.checksum, existing.dstOffset, existing.dstLength) >>> 0;
        }
        continue;
      }
      let tableData;
      if ((table.flags & 32) !== 0) {
        if (table.tag === 1735162214 && glyfTable && locaTable) {
          const result = reconstructGlyf(decompressed, glyfTable.srcOffset, glyfTable.transformLength, out.data, dstOffset);
          if (result.out !== out.data) {
            out.data = result.out;
            out.view = new DataView(result.out.buffer);
          }
          fontInfo.numGlyphs = result.numGlyphs;
          fontInfo.indexFormat = result.indexFormat;
          fontInfo.xMins = result.xMins;
          commit(glyfTable, entryOffset, result.glyfLength);
          const locaEntryOffset = fontInfo.tableEntryByTag.get(TAG_LOCA);
          if (locaEntryOffset !== void 0) {
            ensureOutput(out, dstOffset + pad4(result.locaData.byteLength));
            out.data.set(result.locaData, dstOffset);
            commit(locaTable, locaEntryOffset, result.locaData.byteLength);
          }
          continue;
        } else if (table.tag === 1819239265) continue;
        else if (table.tag === 1752003704) tableData = reconstructHmtx(decompressed, table.srcOffset, table.srcLength, fontInfo.numGlyphs, fontInfo.numHMetrics, fontInfo.xMins);
        else throw new Error(`Unknown transform for table ${tagToString(table.tag)}`);
      } else tableData = decompressed.subarray(table.srcOffset, table.srcOffset + table.srcLength);
      ensureOutput(out, dstOffset + pad4(tableData.byteLength));
      out.data.set(tableData, dstOffset);
      if (table.tag === 1751474532 && tableData.byteLength >= 12) out.view.setUint32(dstOffset + 8, 0);
      commit(table, entryOffset, tableData.byteLength);
    }
    const headTable = sortedTables.find((t) => t.tag === TAG_HEAD);
    if (headTable) {
      const headEntry = writtenTables.get(headTable.key);
      if (headEntry && headEntry.dstLength >= 12) {
        const finalChecksum = isTTC ? fontChecksum : computeChecksum(out.data, 0, SFNT_HEADER_SIZE$1 + SFNT_ENTRY_SIZE$1 * header.numTables) + fontChecksum >>> 0;
        out.view.setUint32(headEntry.dstOffset + 8, 2981146554 - finalChecksum >>> 0);
      }
    }
    return dstOffset;
  }
  function computeTableEntryChecksum(checksum, offset, length) {
    return checksum + offset + length >>> 0;
  }
  function updateTableEntry(view, entryOffset, checksum, offset, length) {
    view.setUint32(entryOffset + 4, checksum);
    view.setUint32(entryOffset + 8, offset);
    view.setUint32(entryOffset + 12, length);
  }

  // src/utils/ttfConverter.ts
  var import_opentype = __toESM(require_opentype(), 1);
  var getLocalizedName = (names, key) => {
    const nameData = names;
    const candidates = [
      nameData[key],
      ...["windows", "macintosh", "unicode"].map((platform) => {
        const platformNames = nameData[platform];
        return platformNames && typeof platformNames === "object" ? platformNames[key] : void 0;
      })
    ];
    return candidates.find((candidate) => candidate !== null && typeof candidate === "object" && Object.values(candidate).some((value) => typeof value === "string"));
  };
  var getPreferredName = (names, key) => {
    var _a;
    const localizedName = getLocalizedName(names, key);
    if (!localizedName) return void 0;
    return (_a = localizedName.en) != null ? _a : Object.values(localizedName).find((value) => typeof value === "string");
  };
  // 轮廓角色规范化：按嵌套深度把轮廓分为外框（偶数层）/ 洞（奇数层），
  // 并统一绕向为外框逆时针（正面积）、洞顺时针（负面积）。
  // 部分字体（尤其可变字体插值后）所有轮廓同向，three 的 ShapePath.toShapes()
  // 会把同向嵌套轮廓当冗余 exclude 掉，导致缺笔画，这里提前修正。
  function splitContours(commands) {
    const contours = [];
    let current = null;
    for (const c of commands) {
      const type = c.type.toLowerCase();
      if (type === "m") {
        current = [c];
        contours.push(current);
      } else if (current) {
        current.push(c);
      }
    }
    return contours.filter((contour) => contour.length >= 2);
  }
  function contourPolyline(contour) {
    const pts = [];
    for (let i = 0; i < contour.length; i++) {
      const c = contour[i];
      const type = c.type.toLowerCase();
      if (type === "z") continue;
      if (pts.length === 0) pts.push({ x: c.x, y: c.y });
      if (type === "q") pts.push({ x: c.x1, y: c.y1 });
      else if (type === "b") {
        pts.push({ x: c.x1, y: c.y1 });
        pts.push({ x: c.x2, y: c.y2 });
      }
      pts.push({ x: c.x, y: c.y });
    }
    return pts;
  }
  function contourSignedArea(pts) {
    let area = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      area += a.x * b.y - b.x * a.y;
    }
    return area / 2;
  }
  function pointInPolygon(pt, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i];
      const b = pts[j];
      if (a.y > pt.y !== b.y > pt.y && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) {
        inside = !inside;
      }
    }
    return inside;
  }
  function reverseContourCommands(contour) {
    // 把单条轮廓的命令序列反转（保留曲线控制点顺序翻转）
    const segments = [];
    for (let i = 1; i < contour.length; i++) {
      const c = contour[i];
      const type = c.type.toLowerCase();
      if (type === "z") continue;
      if (type === "l") segments.push({ type: "l", controls: [], to: { x: c.x, y: c.y } });
      else if (type === "q") segments.push({ type: "q", controls: [{ x: c.x1, y: c.y1 }], to: { x: c.x, y: c.y } });
      else if (type === "b") segments.push({ type: "b", controls: [{ x: c.x1, y: c.y1 }, { x: c.x2, y: c.y2 }], to: { x: c.x, y: c.y } });
      else segments.push({ type: "l", controls: [], to: { x: c.x, y: c.y } });
    }
    // 反转：新起点 = 原最后段的终点；处理段 k 时其反向终点 = 段 k 的原起点
    // （k===0 时为 contour[0] 的 m 点，否则为 segments[k-1].to）。
    const N = segments.length;
    const startPointOf = (k) => (k === 0 ? contour[0] : segments[k - 1].to);
    const out = [{ type: "m", x: segments[N - 1].to.x, y: segments[N - 1].to.y }];
    for (let k = N - 1; k >= 0; k--) {
      const seg = segments[k];
      const end = startPointOf(k);
      const controls = seg.controls.slice().reverse();
      if (seg.type === "q") {
        out.push({ type: "q", x1: controls[0].x, y1: controls[0].y, x: end.x, y: end.y });
      } else if (seg.type === "b") {
        out.push({ type: "b", x1: controls[0].x, y1: controls[0].y, x2: controls[1].x, y2: controls[1].y, x: end.x, y: end.y });
      } else {
        out.push({ type: "l", x: end.x, y: end.y });
      }
    }
    return out;  }
  function normalizeContourRoles(commands) {
    const contours = splitContours(commands);
    if (contours.length <= 1) return commands;
    const polylines = contours.map(contourPolyline);
    const infos = contours.map((contour, i) => {
      const pts = polylines[i];
      let depth = 0;
      for (let j = 0; j < contours.length; j++) {
        if (j === i) continue;
        if (pointInPolygon(pts[0], polylines[j])) depth++;
      }
      return { contour, area: contourSignedArea(pts), isHole: depth % 2 === 1 };
    });
    const out = [];
    for (const info of infos) {
      let contour = info.contour;
      const shouldReverse = info.isHole ? info.area > 0 : info.area < 0;
      if (shouldReverse) contour = reverseContourCommands(contour);
      out.push(...contour);
    }
    return out;
  }
  async function convertTTFtoFaceTypeJson(arrayBuffer, options = {}) {
    const {
      reverseTypeface = false,
      restrictCharacters = false,
      restrictCharacterSet = "",
      outputAsJson = true
    } = options;
    return new Promise((resolve, reject) => {
      var _a, _b;
      try {
        const font = import_opentype.default.parse(arrayBuffer);
        const resultString = convert(font, {
          reverseTypeface,
          restrictCharacters,
          restrictCharacterSet,
          outputAsJson,
          weight: options.weight
        });
        resolve(
          {
            names: font.names,
            fullName: (_b = (_a = getPreferredName(font.names, "fullName")) != null ? _a : getPreferredName(font.names, "fontFamily")) != null ? _b : "",
            data: resultString
          }
        );
      } catch (err) {
        reject(err);
      }
    });
  }
  function convert(font, {
    reverseTypeface,
    restrictCharacters,
    restrictCharacterSet,
    weight
  }) {
    var _a, _b, _c, _d;
    const scale = 1e3 * 100 / ((font.unitsPerEm || 2048) * 72);
    const result = { glyphs: {} };
    // 可变字体：按 wght 轴取变换后的字形轮廓（getTransform 返回插值后的 glyph 副本）。
    const wghtAxis = font.tables.fvar?.axes?.find((axis) => axis.tag === "wght");
    const useVariation = weight != null && wghtAxis && font.variation;
    const transformed = useVariation ? new Map() : null;
    const restriction = {
      range: null,
      set: null
    };
    if (restrictCharacters && restrictCharacterSet) {
      if (restrictCharacterSet.includes("-")) {
        const [start, end] = restrictCharacterSet.split("-");
        if (!isNaN(Number(start)) && !isNaN(Number(end))) {
          restriction.range = [parseInt(start), parseInt(end)];
        }
      }
      if (!restriction.range) {
        restriction.set = restrictCharacterSet;
      }
    }
    const numGlyphs = font.glyphs.length;
    for (let i = 0; i < numGlyphs; i++) {
      const glyph = font.glyphs.get(i);
      const unicodes = [];
      if (glyph.unicode !== void 0) {
        unicodes.push(glyph.unicode);
      }
      if ((_a = glyph.unicodes) == null ? void 0 : _a.length) {
        glyph.unicodes.forEach((u) => {
          if (!unicodes.includes(u)) {
            unicodes.push(u);
          }
        });
      }
      unicodes.forEach((unicode) => {
        var _a2, _b2, _c2;
        const glyphCharacter = String.fromCodePoint(unicode);
        let needToExport = true;
        if (restriction.range) {
          needToExport = unicode >= restriction.range[0] && unicode <= restriction.range[1];
        } else if (restriction.set) {
          needToExport = restriction.set.indexOf(glyphCharacter) !== -1;
        }
        if (needToExport) {
          // getTransform 只有在 glyph.points 已加载时才变换轮廓，这里用 getPath(variation) 保证拿到插值后的 commands（fontSize=1 时坐标即字体单位）。
          if (transformed && !transformed.has(glyph)) {
            const varied = font.variation.getTransform(glyph, { wght: weight });
            // fontSize=unitsPerEm 使 getPath 输出保持字体单位，与下方 scale 基准一致。
            // getPath 输出时 y 已翻转（画布坐标系），这里翻回去与 typeface JSON 的字体单位坐标一致。
            const rawCommands = glyph.getPath(0, 0, font.unitsPerEm || 1e3, { variation: { wght: weight } }, font).commands;
            const variedCommands = rawCommands.map((cmd) => {
              const flipped = { ...cmd };
              if (cmd.y !== void 0) flipped.y = -cmd.y;
              if (cmd.y1 !== void 0) flipped.y1 = -cmd.y1;
              if (cmd.y2 !== void 0) flipped.y2 = -cmd.y2;
              return flipped;
            });
            let xMin = Infinity;
            let xMax = -Infinity;
            for (const command of variedCommands) {
              for (const pt of [command.x, command.x1, command.x2]) {
                if (pt != null) {
                  if (pt < xMin) xMin = pt;
                  if (pt > xMax) xMax = pt;
                }
              }
            }
            transformed.set(glyph, { varied, variedCommands, xMin, xMax });
          }
          const entry = transformed ? transformed.get(glyph) : null;
          const glyphSource = entry ? entry.varied : glyph;
          const commands = reverseTypeface ? reverseCommands(entry ? entry.variedCommands : glyph.path.commands) : normalizeContourRoles(entry ? entry.variedCommands : glyph.path.commands);
          const token = {
            ha: Math.round(((glyphSource.advanceWidth) != null ? glyphSource.advanceWidth : (_a2 = glyph.advanceWidth) != null ? _a2 : 0) * scale),
            x_min: Math.round(((entry ? entry.xMin : glyph.xMin) != null ? (entry ? entry.xMin : glyph.xMin) : (_b2 = glyph.xMin) != null ? _b2 : 0) * scale),
            x_max: Math.round(((entry ? entry.xMax : glyph.xMax) != null ? (entry ? entry.xMax : glyph.xMax) : (_c2 = glyph.xMax) != null ? _c2 : 0) * scale),
            o: ""
          };
          commands.forEach((command) => {
            const cmdType = command.type.toLowerCase() === "c" ? "b" : command.type.toLowerCase();
            token.o += cmdType + " ";
            if ("x" in command && "y" in command) {
              token.o += Math.round(command.x * scale) + " ";
              token.o += Math.round(command.y * scale) + " ";
            }
            if ("x1" in command && "y1" in command) {
              token.o += Math.round(command.x1 * scale) + " ";
              token.o += Math.round(command.y1 * scale) + " ";
            }
            if ("x2" in command && "y2" in command) {
              token.o += Math.round(command.x2 * scale) + " ";
              token.o += Math.round(command.y2 * scale) + " ";
            }
          });
          result.glyphs[glyphCharacter] = token;
        }
      });
    }
    result.familyName = getLocalizedName(font.names, "fontFamily");
    result.ascender = Math.round(font.ascender * scale);
    result.descender = Math.round(font.descender * scale);
    result.underlinePosition = Math.round(font.tables.post.underlinePosition * scale);
    result.underlineThickness = Math.round(font.tables.post.underlineThickness * scale);
    result.boundingBox = {
      yMin: Math.round(font.tables.head.yMin * scale),
      xMin: Math.round(font.tables.head.xMin * scale),
      yMax: Math.round(font.tables.head.yMax * scale),
      xMax: Math.round(font.tables.head.xMax * scale)
    };
    result.resolution = 1e3;
    result.original_font_information = font.tables.name;
    // 可变轴信息：前端据此显示字重滑块（min/default/max）。
    if ((_d = font.tables.fvar) == null ? void 0 : _d.axes) {
      result.fontAxes = font.tables.fvar.axes.map((axis) => ({
        tag: axis.tag,
        min: axis.minValue,
        default: axis.defaultValue,
        max: axis.maxValue
      }));
    }
    const fontSubfamily = (_c = (_b = getPreferredName(font.names, "fontSubfamily")) == null ? void 0 : _b.toLowerCase()) != null ? _c : "";
    if (fontSubfamily.includes("bold")) {
      result.cssFontWeight = "bold";
    } else {
      result.cssFontWeight = "normal";
    }
    if (fontSubfamily.includes("italic")) {
      result.cssFontStyle = "italic";
    } else {
      result.cssFontStyle = "normal";
    }
    return JSON.stringify(result);
  }
  function reverseCommands(commands) {
    const paths = [];
    let path = [];
    commands.forEach((c) => {
      if (c.type.toLowerCase() === "m") {
        path = [c];
        paths.push(path);
      } else if (c.type.toLowerCase() !== "z") {
        path.push(c);
      }
    });
    const reversed = [];
    paths.forEach((p) => {
      const last = p[p.length - 1];
      if ("x" in last && "y" in last) {
        reversed.push({
          type: "M",
          x: last.x,
          y: last.y
        });
      }
      for (let i = p.length - 1; i > 0; i--) {
        const command = p[i];
        const newCmd = { type: command.type };
        if ("x2" in command && "y2" in command && "x1" in command && "y1" in command) {
          newCmd.x1 = command.x2;
          newCmd.y1 = command.y2;
          newCmd.x2 = command.x1;
          newCmd.y2 = command.y1;
        } else if ("x1" in command && "y1" in command) {
          newCmd.x1 = command.x1;
          newCmd.y1 = command.y1;
        }
        const last2 = p[i - 1];
        if ("x" in command && "y" in command && "x" in last2 && "y" in last2) {
          newCmd.x = last2.x;
          newCmd.y = last2.y;
        }
        reversed.push(newCmd);
      }
    });
    return reversed;
  }

  // src/utils/fontWorker.ts
  var parseUnicodeRange = (value) => value.replace(/^U\+/i, "").split(",").map((part) => {
    const range = part.trim().replace(/^U\+/i, "").split(/\s+/)[0];
    if (range.includes("?")) {
      return [parseInt(range.replace(/\?/g, "0"), 16), parseInt(range.replace(/\?/g, "F"), 16)];
    }
    const [start, end] = range.split("-");
    const startCp = parseInt(start, 16);
    const endCp = end !== void 0 ? parseInt(end, 16) : startCp;
    return [startCp, endCp];
  });
  var parseCssFontFaces = (css) => {
    const faces = [];
    const faceRegex = /@font-face\s*\{([^}]*)\}/g;
    let match;
    while ((match = faceRegex.exec(css)) !== null) {
      const body = match[1];
      const srcMatch = body.match(/url\(\s*["']?([^"')]+)["']?\s*\)/);
      if (!srcMatch) continue;
      const rangeMatch = body.match(/unicode-range:\s*([^;}]+)[;}]/);
      faces.push({
        src: srcMatch[1],
        unicodeRange: rangeMatch ? parseUnicodeRange(rangeMatch[1]) : void 0
      });
    }
    return faces;
  };
  var resolveUrl = (base, src) => new URL(src, base).toString();
  var fetchBuffer = async (url) => {
    // no-store：同上，避免读到缓存的 204 空响应；no-referrer：zeoseven 对带 Referer 的请求回 204。
    const response = await fetch(url, { referrerPolicy: "no-referrer", cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
    return response.arrayBuffer();
  };
  var toTtfBuffer = async (buffer) => {
    const view = new Uint8Array(buffer, 0, 4);
    const magic = String.fromCharCode(...view);
    if (magic === "wOF2") {
      const out = await woff2Decode(new Uint8Array(buffer));
      return out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength);
    }
    return buffer;
  };
  var convertSegments = async (segments, weight) => {
    var _a;
    let mergedGlyphs;
    let primary;
    for (const segment of segments) {
      let result;
      try {
        result = await convertTTFtoFaceTypeJson(await toTtfBuffer(segment), { weight });
      } catch {
        continue;
      }
      if (!primary) primary = result;
      const glyphs = (_a = JSON.parse(result.data).glyphs) != null ? _a : {};
      if (!mergedGlyphs) mergedGlyphs = {};
      for (const [char, glyph] of Object.entries(glyphs)) {
        if (!(char in mergedGlyphs)) mergedGlyphs[char] = glyph;
      }
    }
    if (!primary || !mergedGlyphs) throw new Error("No font segment could be parsed");
    const data2 = JSON.parse(primary.data);
    data2.glyphs = mergedGlyphs;
    return { ...primary, data: JSON.stringify(data2) };
  };
  var cssFacesCache = /* @__PURE__ */ new Map();
  var cssGlyphsCache = /* @__PURE__ */ new Map();
  var cssPrimaryCache = /* @__PURE__ */ new Map();
  var mergedJsonCache = /* @__PURE__ */ new Map();
  var wholeFontCache = /* @__PURE__ */ new Map();
  var rangeCovers = (ranges, codePoint) => {
    if (!ranges) return true;
    return ranges.some(([start, end]) => codePoint >= start && codePoint <= end);
  };
  var subsetConcurrency = 3;
  var downloadCssSubsets = async (cssUrl, subsets, resolve, weight) => {
    const cacheKey = cssUrl + (weight != null ? "#w" + weight : "");
    const glyphCache = cssGlyphsCache.get(cacheKey);
    const queue = subsets.filter((s) => !glyphCache.has(resolve(s.src)));
    let failed = 0;
    const worker = async () => {
      var _a;
      while (queue.length > 0) {
        const subset = queue.shift();
        const url = resolve(subset.src);
        if (glyphCache.has(url)) continue;
        try {
          const buffer = await fetchBuffer(url);
          const result = await convertTTFtoFaceTypeJson(await toTtfBuffer(buffer), { weight });
          const glyphs = (_a = JSON.parse(result.data).glyphs) != null ? _a : {};
          if (!cssPrimaryCache.has(cacheKey)) cssPrimaryCache.set(cacheKey, result);
          glyphCache.set(url, glyphs);
        } catch (e) {
          failed += 1;
          console.warn(`Remote font subset failed: ${url}`, e);
        }
      }
    };
    await Promise.all(Array.from({ length: subsetConcurrency }, worker));
    return failed;
  };
  var loadCssFontOnDemand = async (cssUrl, neededChars, weight) => {
    const cacheKey = cssUrl + (weight != null ? "#w" + weight : "");
    let faces = cssFacesCache.get(cssUrl);
    if (!faces) {
      // no-store：浏览器可能缓存了 CDN 之前的 204 空响应（max-age 内一直返回空）。
      const response = await fetch(cssUrl, { referrerPolicy: "no-referrer", cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status} for ${cssUrl}`);
      const css = await response.text();
      faces = parseCssFontFaces(css);
      if (faces.length === 0) throw new Error("No @font-face rules found in CSS");
      cssFacesCache.set(cssUrl, faces);
    }
    if (!cssGlyphsCache.has(cacheKey)) cssGlyphsCache.set(cacheKey, /* @__PURE__ */ new Map());
    const resolve = (src) => resolveUrl(cssUrl, src);
    const codePoints = [...neededChars].map((c) => c.codePointAt(0));
    const neededSubsets = faces.filter(
      (face) => codePoints.some((cp) => rangeCovers(face.unicodeRange, cp))
    );
    let failed = await downloadCssSubsets(cssUrl, neededSubsets, resolve, weight);
    let glyphCache = cssGlyphsCache.get(cacheKey);
    // 网络抖动导致子集全部失败时重试一次（失败子集不进缓存，重试只下载缺失部分）。
    if (glyphCache.size === 0 && failed > 0 && neededSubsets.length > 0) {
      failed = await downloadCssSubsets(cssUrl, neededSubsets, resolve, weight);
      glyphCache = cssGlyphsCache.get(cacheKey);
    }
    // 该 CSS 不包含所需字符（unicode-range 未覆盖）时返回空结果，由多 CSS 合并取其他分段。
    if (glyphCache.size === 0) return JSON.stringify({ glyphs: {},});
    if (failed > 0) console.warn(`Remote font: ${failed}/${neededSubsets.length} subsets failed for ${cssUrl}`);
    let totalGlyphs = 0;
    for (const glyphs of glyphCache.values()) totalGlyphs += Object.keys(glyphs).length;
    const merged = mergedJsonCache.get(cacheKey);
    if (merged && merged.count === totalGlyphs) {
      return merged.json;
    }
    const mergedGlyphs = {};
    for (const glyphs of glyphCache.values()) {
      for (const [char, glyph] of Object.entries(glyphs)) {
        if (!(char in mergedGlyphs)) mergedGlyphs[char] = glyph;
      }
    }
    const primary = cssPrimaryCache.get(cacheKey);
    const data2 = JSON.parse(primary.data);
    data2.glyphs = mergedGlyphs;
    const json = JSON.stringify(data2);
    mergedJsonCache.set(cacheKey, { count: totalGlyphs, json });
    return json;
  };
  var isCssFontUrl = (url) => url.includes("result.css") || url.includes("css2?family=") || url.includes(".css");
  var loadWholeFont = async (fontUrl, weight) => {
    const cacheKey = fontUrl + (weight != null ? "#w" + weight : "");
    const cached = wholeFontCache.get(cacheKey);
    if (cached) return cached;
    const buffer = await fetchBuffer(fontUrl);
    const result = await convertSegments([buffer], weight);
    wholeFontCache.set(cacheKey, result.data);
    return result.data;
  };
  var workerScope = self;
  workerScope.addEventListener("message", async (event) => {
    const { id, fontUrl, chars, weight } = event.data;
    try {
      const urls = Array.isArray(fontUrl) ? fontUrl : [fontUrl];
      let json;
      if (urls.some((u) => isCssFontUrl(u))) {
        const jsons = await Promise.all(urls.map((u) => loadCssFontOnDemand(u, new Set(chars), weight)));
        if (jsons.length === 1) {
          json = jsons[0];
        } else {
          const mergedGlyphs = {};
          let primary = null;
          for (const text of jsons) {
            const parsed = JSON.parse(text);
            // 元数据取第一个有字形的分段，空分段只贡献字形。
            if (!primary && Object.keys(parsed.glyphs || {}).length > 0) primary = parsed;
            for (const [char, glyph] of Object.entries(parsed.glyphs || {})) {
              if (!(char in mergedGlyphs)) mergedGlyphs[char] = glyph;
            }
          }
          if (!primary) primary = JSON.parse(jsons[0]);
          primary.glyphs = mergedGlyphs;
          json = JSON.stringify(primary);
        }
      } else {
        json = await loadWholeFont(urls[0], weight);
      }
      workerScope.postMessage({ id, json });
    } catch (e) {
      workerScope.postMessage({ id, error: e instanceof Error ? e.message : String(e) });
    }
  });
})();
