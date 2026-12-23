import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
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
var __commonJS = (cb, mod) => function __require2() {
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

// node_modules/media-typer/index.js
var require_media_typer = __commonJS({
  "node_modules/media-typer/index.js"(exports) {
    var paramRegExp = /; *([!#$%&'\*\+\-\.0-9A-Z\^_`a-z\|~]+) *= *("(?:[ !\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u0020-\u007e])*"|[!#$%&'\*\+\-\.0-9A-Z\^_`a-z\|~]+) */g;
    var textRegExp = /^[\u0020-\u007e\u0080-\u00ff]+$/;
    var tokenRegExp = /^[!#$%&'\*\+\-\.0-9A-Z\^_`a-z\|~]+$/;
    var qescRegExp = /\\([\u0000-\u007f])/g;
    var quoteRegExp = /([\\"])/g;
    var subtypeNameRegExp = /^[A-Za-z0-9][A-Za-z0-9!#$&^_.-]{0,126}$/;
    var typeNameRegExp = /^[A-Za-z0-9][A-Za-z0-9!#$&^_-]{0,126}$/;
    var typeRegExp = /^ *([A-Za-z0-9][A-Za-z0-9!#$&^_-]{0,126})\/([A-Za-z0-9][A-Za-z0-9!#$&^_.+-]{0,126}) *$/;
    exports.format = format;
    exports.parse = parse;
    function format(obj) {
      if (!obj || typeof obj !== "object") {
        throw new TypeError("argument obj is required");
      }
      var parameters = obj.parameters;
      var subtype = obj.subtype;
      var suffix = obj.suffix;
      var type = obj.type;
      if (!type || !typeNameRegExp.test(type)) {
        throw new TypeError("invalid type");
      }
      if (!subtype || !subtypeNameRegExp.test(subtype)) {
        throw new TypeError("invalid subtype");
      }
      var string = type + "/" + subtype;
      if (suffix) {
        if (!typeNameRegExp.test(suffix)) {
          throw new TypeError("invalid suffix");
        }
        string += "+" + suffix;
      }
      if (parameters && typeof parameters === "object") {
        var param;
        var params = Object.keys(parameters).sort();
        for (var i = 0; i < params.length; i++) {
          param = params[i];
          if (!tokenRegExp.test(param)) {
            throw new TypeError("invalid parameter name");
          }
          string += "; " + param + "=" + qstring(parameters[param]);
        }
      }
      return string;
    }
    function parse(string) {
      if (!string) {
        throw new TypeError("argument string is required");
      }
      if (typeof string === "object") {
        string = getcontenttype(string);
      }
      if (typeof string !== "string") {
        throw new TypeError("argument string is required to be a string");
      }
      var index = string.indexOf(";");
      var type = index !== -1 ? string.substr(0, index) : string;
      var key;
      var match;
      var obj = splitType(type);
      var params = {};
      var value;
      paramRegExp.lastIndex = index;
      while (match = paramRegExp.exec(string)) {
        if (match.index !== index) {
          throw new TypeError("invalid parameter format");
        }
        index += match[0].length;
        key = match[1].toLowerCase();
        value = match[2];
        if (value[0] === '"') {
          value = value.substr(1, value.length - 2).replace(qescRegExp, "$1");
        }
        params[key] = value;
      }
      if (index !== -1 && index !== string.length) {
        throw new TypeError("invalid parameter format");
      }
      obj.parameters = params;
      return obj;
    }
    function getcontenttype(obj) {
      if (typeof obj.getHeader === "function") {
        return obj.getHeader("content-type");
      }
      if (typeof obj.headers === "object") {
        return obj.headers && obj.headers["content-type"];
      }
    }
    function qstring(val) {
      var str = String(val);
      if (tokenRegExp.test(str)) {
        return str;
      }
      if (str.length > 0 && !textRegExp.test(str)) {
        throw new TypeError("invalid parameter value");
      }
      return '"' + str.replace(quoteRegExp, "\\$1") + '"';
    }
    function splitType(string) {
      var match = typeRegExp.exec(string.toLowerCase());
      if (!match) {
        throw new TypeError("invalid media type");
      }
      var type = match[1];
      var subtype = match[2];
      var suffix;
      var index = subtype.lastIndexOf("+");
      if (index !== -1) {
        suffix = subtype.substr(index + 1);
        subtype = subtype.substr(0, index);
      }
      var obj = {
        type,
        subtype,
        suffix
      };
      return obj;
    }
  }
});

// node_modules/mime-db/db.json
var require_db = __commonJS({
  "node_modules/mime-db/db.json"(exports, module) {
    module.exports = {
      "application/1d-interleaved-parityfec": {
        source: "iana"
      },
      "application/3gpdash-qoe-report+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/3gpp-ims+xml": {
        source: "iana",
        compressible: true
      },
      "application/3gpphal+json": {
        source: "iana",
        compressible: true
      },
      "application/3gpphalforms+json": {
        source: "iana",
        compressible: true
      },
      "application/a2l": {
        source: "iana"
      },
      "application/ace+cbor": {
        source: "iana"
      },
      "application/activemessage": {
        source: "iana"
      },
      "application/activity+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-costmap+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-costmapfilter+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-directory+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-endpointcost+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-endpointcostparams+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-endpointprop+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-endpointpropparams+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-error+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-networkmap+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-networkmapfilter+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-updatestreamcontrol+json": {
        source: "iana",
        compressible: true
      },
      "application/alto-updatestreamparams+json": {
        source: "iana",
        compressible: true
      },
      "application/aml": {
        source: "iana"
      },
      "application/andrew-inset": {
        source: "iana",
        extensions: ["ez"]
      },
      "application/applefile": {
        source: "iana"
      },
      "application/applixware": {
        source: "apache",
        extensions: ["aw"]
      },
      "application/at+jwt": {
        source: "iana"
      },
      "application/atf": {
        source: "iana"
      },
      "application/atfx": {
        source: "iana"
      },
      "application/atom+xml": {
        source: "iana",
        compressible: true,
        extensions: ["atom"]
      },
      "application/atomcat+xml": {
        source: "iana",
        compressible: true,
        extensions: ["atomcat"]
      },
      "application/atomdeleted+xml": {
        source: "iana",
        compressible: true,
        extensions: ["atomdeleted"]
      },
      "application/atomicmail": {
        source: "iana"
      },
      "application/atomsvc+xml": {
        source: "iana",
        compressible: true,
        extensions: ["atomsvc"]
      },
      "application/atsc-dwd+xml": {
        source: "iana",
        compressible: true,
        extensions: ["dwd"]
      },
      "application/atsc-dynamic-event-message": {
        source: "iana"
      },
      "application/atsc-held+xml": {
        source: "iana",
        compressible: true,
        extensions: ["held"]
      },
      "application/atsc-rdt+json": {
        source: "iana",
        compressible: true
      },
      "application/atsc-rsat+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rsat"]
      },
      "application/atxml": {
        source: "iana"
      },
      "application/auth-policy+xml": {
        source: "iana",
        compressible: true
      },
      "application/bacnet-xdd+zip": {
        source: "iana",
        compressible: false
      },
      "application/batch-smtp": {
        source: "iana"
      },
      "application/bdoc": {
        compressible: false,
        extensions: ["bdoc"]
      },
      "application/beep+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/calendar+json": {
        source: "iana",
        compressible: true
      },
      "application/calendar+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xcs"]
      },
      "application/call-completion": {
        source: "iana"
      },
      "application/cals-1840": {
        source: "iana"
      },
      "application/captive+json": {
        source: "iana",
        compressible: true
      },
      "application/cbor": {
        source: "iana"
      },
      "application/cbor-seq": {
        source: "iana"
      },
      "application/cccex": {
        source: "iana"
      },
      "application/ccmp+xml": {
        source: "iana",
        compressible: true
      },
      "application/ccxml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["ccxml"]
      },
      "application/cdfx+xml": {
        source: "iana",
        compressible: true,
        extensions: ["cdfx"]
      },
      "application/cdmi-capability": {
        source: "iana",
        extensions: ["cdmia"]
      },
      "application/cdmi-container": {
        source: "iana",
        extensions: ["cdmic"]
      },
      "application/cdmi-domain": {
        source: "iana",
        extensions: ["cdmid"]
      },
      "application/cdmi-object": {
        source: "iana",
        extensions: ["cdmio"]
      },
      "application/cdmi-queue": {
        source: "iana",
        extensions: ["cdmiq"]
      },
      "application/cdni": {
        source: "iana"
      },
      "application/cea": {
        source: "iana"
      },
      "application/cea-2018+xml": {
        source: "iana",
        compressible: true
      },
      "application/cellml+xml": {
        source: "iana",
        compressible: true
      },
      "application/cfw": {
        source: "iana"
      },
      "application/city+json": {
        source: "iana",
        compressible: true
      },
      "application/clr": {
        source: "iana"
      },
      "application/clue+xml": {
        source: "iana",
        compressible: true
      },
      "application/clue_info+xml": {
        source: "iana",
        compressible: true
      },
      "application/cms": {
        source: "iana"
      },
      "application/cnrp+xml": {
        source: "iana",
        compressible: true
      },
      "application/coap-group+json": {
        source: "iana",
        compressible: true
      },
      "application/coap-payload": {
        source: "iana"
      },
      "application/commonground": {
        source: "iana"
      },
      "application/conference-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/cose": {
        source: "iana"
      },
      "application/cose-key": {
        source: "iana"
      },
      "application/cose-key-set": {
        source: "iana"
      },
      "application/cpl+xml": {
        source: "iana",
        compressible: true,
        extensions: ["cpl"]
      },
      "application/csrattrs": {
        source: "iana"
      },
      "application/csta+xml": {
        source: "iana",
        compressible: true
      },
      "application/cstadata+xml": {
        source: "iana",
        compressible: true
      },
      "application/csvm+json": {
        source: "iana",
        compressible: true
      },
      "application/cu-seeme": {
        source: "apache",
        extensions: ["cu"]
      },
      "application/cwt": {
        source: "iana"
      },
      "application/cybercash": {
        source: "iana"
      },
      "application/dart": {
        compressible: true
      },
      "application/dash+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mpd"]
      },
      "application/dash-patch+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mpp"]
      },
      "application/dashdelta": {
        source: "iana"
      },
      "application/davmount+xml": {
        source: "iana",
        compressible: true,
        extensions: ["davmount"]
      },
      "application/dca-rft": {
        source: "iana"
      },
      "application/dcd": {
        source: "iana"
      },
      "application/dec-dx": {
        source: "iana"
      },
      "application/dialog-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/dicom": {
        source: "iana"
      },
      "application/dicom+json": {
        source: "iana",
        compressible: true
      },
      "application/dicom+xml": {
        source: "iana",
        compressible: true
      },
      "application/dii": {
        source: "iana"
      },
      "application/dit": {
        source: "iana"
      },
      "application/dns": {
        source: "iana"
      },
      "application/dns+json": {
        source: "iana",
        compressible: true
      },
      "application/dns-message": {
        source: "iana"
      },
      "application/docbook+xml": {
        source: "apache",
        compressible: true,
        extensions: ["dbk"]
      },
      "application/dots+cbor": {
        source: "iana"
      },
      "application/dskpp+xml": {
        source: "iana",
        compressible: true
      },
      "application/dssc+der": {
        source: "iana",
        extensions: ["dssc"]
      },
      "application/dssc+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xdssc"]
      },
      "application/dvcs": {
        source: "iana"
      },
      "application/ecmascript": {
        source: "iana",
        compressible: true,
        extensions: ["es", "ecma"]
      },
      "application/edi-consent": {
        source: "iana"
      },
      "application/edi-x12": {
        source: "iana",
        compressible: false
      },
      "application/edifact": {
        source: "iana",
        compressible: false
      },
      "application/efi": {
        source: "iana"
      },
      "application/elm+json": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/elm+xml": {
        source: "iana",
        compressible: true
      },
      "application/emergencycalldata.cap+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/emergencycalldata.comment+xml": {
        source: "iana",
        compressible: true
      },
      "application/emergencycalldata.control+xml": {
        source: "iana",
        compressible: true
      },
      "application/emergencycalldata.deviceinfo+xml": {
        source: "iana",
        compressible: true
      },
      "application/emergencycalldata.ecall.msd": {
        source: "iana"
      },
      "application/emergencycalldata.providerinfo+xml": {
        source: "iana",
        compressible: true
      },
      "application/emergencycalldata.serviceinfo+xml": {
        source: "iana",
        compressible: true
      },
      "application/emergencycalldata.subscriberinfo+xml": {
        source: "iana",
        compressible: true
      },
      "application/emergencycalldata.veds+xml": {
        source: "iana",
        compressible: true
      },
      "application/emma+xml": {
        source: "iana",
        compressible: true,
        extensions: ["emma"]
      },
      "application/emotionml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["emotionml"]
      },
      "application/encaprtp": {
        source: "iana"
      },
      "application/epp+xml": {
        source: "iana",
        compressible: true
      },
      "application/epub+zip": {
        source: "iana",
        compressible: false,
        extensions: ["epub"]
      },
      "application/eshop": {
        source: "iana"
      },
      "application/exi": {
        source: "iana",
        extensions: ["exi"]
      },
      "application/expect-ct-report+json": {
        source: "iana",
        compressible: true
      },
      "application/express": {
        source: "iana",
        extensions: ["exp"]
      },
      "application/fastinfoset": {
        source: "iana"
      },
      "application/fastsoap": {
        source: "iana"
      },
      "application/fdt+xml": {
        source: "iana",
        compressible: true,
        extensions: ["fdt"]
      },
      "application/fhir+json": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/fhir+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/fido.trusted-apps+json": {
        compressible: true
      },
      "application/fits": {
        source: "iana"
      },
      "application/flexfec": {
        source: "iana"
      },
      "application/font-sfnt": {
        source: "iana"
      },
      "application/font-tdpfr": {
        source: "iana",
        extensions: ["pfr"]
      },
      "application/font-woff": {
        source: "iana",
        compressible: false
      },
      "application/framework-attributes+xml": {
        source: "iana",
        compressible: true
      },
      "application/geo+json": {
        source: "iana",
        compressible: true,
        extensions: ["geojson"]
      },
      "application/geo+json-seq": {
        source: "iana"
      },
      "application/geopackage+sqlite3": {
        source: "iana"
      },
      "application/geoxacml+xml": {
        source: "iana",
        compressible: true
      },
      "application/gltf-buffer": {
        source: "iana"
      },
      "application/gml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["gml"]
      },
      "application/gpx+xml": {
        source: "apache",
        compressible: true,
        extensions: ["gpx"]
      },
      "application/gxf": {
        source: "apache",
        extensions: ["gxf"]
      },
      "application/gzip": {
        source: "iana",
        compressible: false,
        extensions: ["gz"]
      },
      "application/h224": {
        source: "iana"
      },
      "application/held+xml": {
        source: "iana",
        compressible: true
      },
      "application/hjson": {
        extensions: ["hjson"]
      },
      "application/http": {
        source: "iana"
      },
      "application/hyperstudio": {
        source: "iana",
        extensions: ["stk"]
      },
      "application/ibe-key-request+xml": {
        source: "iana",
        compressible: true
      },
      "application/ibe-pkg-reply+xml": {
        source: "iana",
        compressible: true
      },
      "application/ibe-pp-data": {
        source: "iana"
      },
      "application/iges": {
        source: "iana"
      },
      "application/im-iscomposing+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/index": {
        source: "iana"
      },
      "application/index.cmd": {
        source: "iana"
      },
      "application/index.obj": {
        source: "iana"
      },
      "application/index.response": {
        source: "iana"
      },
      "application/index.vnd": {
        source: "iana"
      },
      "application/inkml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["ink", "inkml"]
      },
      "application/iotp": {
        source: "iana"
      },
      "application/ipfix": {
        source: "iana",
        extensions: ["ipfix"]
      },
      "application/ipp": {
        source: "iana"
      },
      "application/isup": {
        source: "iana"
      },
      "application/its+xml": {
        source: "iana",
        compressible: true,
        extensions: ["its"]
      },
      "application/java-archive": {
        source: "apache",
        compressible: false,
        extensions: ["jar", "war", "ear"]
      },
      "application/java-serialized-object": {
        source: "apache",
        compressible: false,
        extensions: ["ser"]
      },
      "application/java-vm": {
        source: "apache",
        compressible: false,
        extensions: ["class"]
      },
      "application/javascript": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["js", "mjs"]
      },
      "application/jf2feed+json": {
        source: "iana",
        compressible: true
      },
      "application/jose": {
        source: "iana"
      },
      "application/jose+json": {
        source: "iana",
        compressible: true
      },
      "application/jrd+json": {
        source: "iana",
        compressible: true
      },
      "application/jscalendar+json": {
        source: "iana",
        compressible: true
      },
      "application/json": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["json", "map"]
      },
      "application/json-patch+json": {
        source: "iana",
        compressible: true
      },
      "application/json-seq": {
        source: "iana"
      },
      "application/json5": {
        extensions: ["json5"]
      },
      "application/jsonml+json": {
        source: "apache",
        compressible: true,
        extensions: ["jsonml"]
      },
      "application/jwk+json": {
        source: "iana",
        compressible: true
      },
      "application/jwk-set+json": {
        source: "iana",
        compressible: true
      },
      "application/jwt": {
        source: "iana"
      },
      "application/kpml-request+xml": {
        source: "iana",
        compressible: true
      },
      "application/kpml-response+xml": {
        source: "iana",
        compressible: true
      },
      "application/ld+json": {
        source: "iana",
        compressible: true,
        extensions: ["jsonld"]
      },
      "application/lgr+xml": {
        source: "iana",
        compressible: true,
        extensions: ["lgr"]
      },
      "application/link-format": {
        source: "iana"
      },
      "application/load-control+xml": {
        source: "iana",
        compressible: true
      },
      "application/lost+xml": {
        source: "iana",
        compressible: true,
        extensions: ["lostxml"]
      },
      "application/lostsync+xml": {
        source: "iana",
        compressible: true
      },
      "application/lpf+zip": {
        source: "iana",
        compressible: false
      },
      "application/lxf": {
        source: "iana"
      },
      "application/mac-binhex40": {
        source: "iana",
        extensions: ["hqx"]
      },
      "application/mac-compactpro": {
        source: "apache",
        extensions: ["cpt"]
      },
      "application/macwriteii": {
        source: "iana"
      },
      "application/mads+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mads"]
      },
      "application/manifest+json": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["webmanifest"]
      },
      "application/marc": {
        source: "iana",
        extensions: ["mrc"]
      },
      "application/marcxml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mrcx"]
      },
      "application/mathematica": {
        source: "iana",
        extensions: ["ma", "nb", "mb"]
      },
      "application/mathml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mathml"]
      },
      "application/mathml-content+xml": {
        source: "iana",
        compressible: true
      },
      "application/mathml-presentation+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-associated-procedure-description+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-deregister+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-envelope+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-msk+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-msk-response+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-protection-description+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-reception-report+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-register+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-register-response+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-schedule+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbms-user-service-description+xml": {
        source: "iana",
        compressible: true
      },
      "application/mbox": {
        source: "iana",
        extensions: ["mbox"]
      },
      "application/media-policy-dataset+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mpf"]
      },
      "application/media_control+xml": {
        source: "iana",
        compressible: true
      },
      "application/mediaservercontrol+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mscml"]
      },
      "application/merge-patch+json": {
        source: "iana",
        compressible: true
      },
      "application/metalink+xml": {
        source: "apache",
        compressible: true,
        extensions: ["metalink"]
      },
      "application/metalink4+xml": {
        source: "iana",
        compressible: true,
        extensions: ["meta4"]
      },
      "application/mets+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mets"]
      },
      "application/mf4": {
        source: "iana"
      },
      "application/mikey": {
        source: "iana"
      },
      "application/mipc": {
        source: "iana"
      },
      "application/missing-blocks+cbor-seq": {
        source: "iana"
      },
      "application/mmt-aei+xml": {
        source: "iana",
        compressible: true,
        extensions: ["maei"]
      },
      "application/mmt-usd+xml": {
        source: "iana",
        compressible: true,
        extensions: ["musd"]
      },
      "application/mods+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mods"]
      },
      "application/moss-keys": {
        source: "iana"
      },
      "application/moss-signature": {
        source: "iana"
      },
      "application/mosskey-data": {
        source: "iana"
      },
      "application/mosskey-request": {
        source: "iana"
      },
      "application/mp21": {
        source: "iana",
        extensions: ["m21", "mp21"]
      },
      "application/mp4": {
        source: "iana",
        extensions: ["mp4s", "m4p"]
      },
      "application/mpeg4-generic": {
        source: "iana"
      },
      "application/mpeg4-iod": {
        source: "iana"
      },
      "application/mpeg4-iod-xmt": {
        source: "iana"
      },
      "application/mrb-consumer+xml": {
        source: "iana",
        compressible: true
      },
      "application/mrb-publish+xml": {
        source: "iana",
        compressible: true
      },
      "application/msc-ivr+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/msc-mixer+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/msword": {
        source: "iana",
        compressible: false,
        extensions: ["doc", "dot"]
      },
      "application/mud+json": {
        source: "iana",
        compressible: true
      },
      "application/multipart-core": {
        source: "iana"
      },
      "application/mxf": {
        source: "iana",
        extensions: ["mxf"]
      },
      "application/n-quads": {
        source: "iana",
        extensions: ["nq"]
      },
      "application/n-triples": {
        source: "iana",
        extensions: ["nt"]
      },
      "application/nasdata": {
        source: "iana"
      },
      "application/news-checkgroups": {
        source: "iana",
        charset: "US-ASCII"
      },
      "application/news-groupinfo": {
        source: "iana",
        charset: "US-ASCII"
      },
      "application/news-transmission": {
        source: "iana"
      },
      "application/nlsml+xml": {
        source: "iana",
        compressible: true
      },
      "application/node": {
        source: "iana",
        extensions: ["cjs"]
      },
      "application/nss": {
        source: "iana"
      },
      "application/oauth-authz-req+jwt": {
        source: "iana"
      },
      "application/oblivious-dns-message": {
        source: "iana"
      },
      "application/ocsp-request": {
        source: "iana"
      },
      "application/ocsp-response": {
        source: "iana"
      },
      "application/octet-stream": {
        source: "iana",
        compressible: false,
        extensions: ["bin", "dms", "lrf", "mar", "so", "dist", "distz", "pkg", "bpk", "dump", "elc", "deploy", "exe", "dll", "deb", "dmg", "iso", "img", "msi", "msp", "msm", "buffer"]
      },
      "application/oda": {
        source: "iana",
        extensions: ["oda"]
      },
      "application/odm+xml": {
        source: "iana",
        compressible: true
      },
      "application/odx": {
        source: "iana"
      },
      "application/oebps-package+xml": {
        source: "iana",
        compressible: true,
        extensions: ["opf"]
      },
      "application/ogg": {
        source: "iana",
        compressible: false,
        extensions: ["ogx"]
      },
      "application/omdoc+xml": {
        source: "apache",
        compressible: true,
        extensions: ["omdoc"]
      },
      "application/onenote": {
        source: "apache",
        extensions: ["onetoc", "onetoc2", "onetmp", "onepkg"]
      },
      "application/opc-nodeset+xml": {
        source: "iana",
        compressible: true
      },
      "application/oscore": {
        source: "iana"
      },
      "application/oxps": {
        source: "iana",
        extensions: ["oxps"]
      },
      "application/p21": {
        source: "iana"
      },
      "application/p21+zip": {
        source: "iana",
        compressible: false
      },
      "application/p2p-overlay+xml": {
        source: "iana",
        compressible: true,
        extensions: ["relo"]
      },
      "application/parityfec": {
        source: "iana"
      },
      "application/passport": {
        source: "iana"
      },
      "application/patch-ops-error+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xer"]
      },
      "application/pdf": {
        source: "iana",
        compressible: false,
        extensions: ["pdf"]
      },
      "application/pdx": {
        source: "iana"
      },
      "application/pem-certificate-chain": {
        source: "iana"
      },
      "application/pgp-encrypted": {
        source: "iana",
        compressible: false,
        extensions: ["pgp"]
      },
      "application/pgp-keys": {
        source: "iana",
        extensions: ["asc"]
      },
      "application/pgp-signature": {
        source: "iana",
        extensions: ["asc", "sig"]
      },
      "application/pics-rules": {
        source: "apache",
        extensions: ["prf"]
      },
      "application/pidf+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/pidf-diff+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/pkcs10": {
        source: "iana",
        extensions: ["p10"]
      },
      "application/pkcs12": {
        source: "iana"
      },
      "application/pkcs7-mime": {
        source: "iana",
        extensions: ["p7m", "p7c"]
      },
      "application/pkcs7-signature": {
        source: "iana",
        extensions: ["p7s"]
      },
      "application/pkcs8": {
        source: "iana",
        extensions: ["p8"]
      },
      "application/pkcs8-encrypted": {
        source: "iana"
      },
      "application/pkix-attr-cert": {
        source: "iana",
        extensions: ["ac"]
      },
      "application/pkix-cert": {
        source: "iana",
        extensions: ["cer"]
      },
      "application/pkix-crl": {
        source: "iana",
        extensions: ["crl"]
      },
      "application/pkix-pkipath": {
        source: "iana",
        extensions: ["pkipath"]
      },
      "application/pkixcmp": {
        source: "iana",
        extensions: ["pki"]
      },
      "application/pls+xml": {
        source: "iana",
        compressible: true,
        extensions: ["pls"]
      },
      "application/poc-settings+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/postscript": {
        source: "iana",
        compressible: true,
        extensions: ["ai", "eps", "ps"]
      },
      "application/ppsp-tracker+json": {
        source: "iana",
        compressible: true
      },
      "application/problem+json": {
        source: "iana",
        compressible: true
      },
      "application/problem+xml": {
        source: "iana",
        compressible: true
      },
      "application/provenance+xml": {
        source: "iana",
        compressible: true,
        extensions: ["provx"]
      },
      "application/prs.alvestrand.titrax-sheet": {
        source: "iana"
      },
      "application/prs.cww": {
        source: "iana",
        extensions: ["cww"]
      },
      "application/prs.cyn": {
        source: "iana",
        charset: "7-BIT"
      },
      "application/prs.hpub+zip": {
        source: "iana",
        compressible: false
      },
      "application/prs.nprend": {
        source: "iana"
      },
      "application/prs.plucker": {
        source: "iana"
      },
      "application/prs.rdf-xml-crypt": {
        source: "iana"
      },
      "application/prs.xsf+xml": {
        source: "iana",
        compressible: true
      },
      "application/pskc+xml": {
        source: "iana",
        compressible: true,
        extensions: ["pskcxml"]
      },
      "application/pvd+json": {
        source: "iana",
        compressible: true
      },
      "application/qsig": {
        source: "iana"
      },
      "application/raml+yaml": {
        compressible: true,
        extensions: ["raml"]
      },
      "application/raptorfec": {
        source: "iana"
      },
      "application/rdap+json": {
        source: "iana",
        compressible: true
      },
      "application/rdf+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rdf", "owl"]
      },
      "application/reginfo+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rif"]
      },
      "application/relax-ng-compact-syntax": {
        source: "iana",
        extensions: ["rnc"]
      },
      "application/remote-printing": {
        source: "iana"
      },
      "application/reputon+json": {
        source: "iana",
        compressible: true
      },
      "application/resource-lists+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rl"]
      },
      "application/resource-lists-diff+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rld"]
      },
      "application/rfc+xml": {
        source: "iana",
        compressible: true
      },
      "application/riscos": {
        source: "iana"
      },
      "application/rlmi+xml": {
        source: "iana",
        compressible: true
      },
      "application/rls-services+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rs"]
      },
      "application/route-apd+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rapd"]
      },
      "application/route-s-tsid+xml": {
        source: "iana",
        compressible: true,
        extensions: ["sls"]
      },
      "application/route-usd+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rusd"]
      },
      "application/rpki-ghostbusters": {
        source: "iana",
        extensions: ["gbr"]
      },
      "application/rpki-manifest": {
        source: "iana",
        extensions: ["mft"]
      },
      "application/rpki-publication": {
        source: "iana"
      },
      "application/rpki-roa": {
        source: "iana",
        extensions: ["roa"]
      },
      "application/rpki-updown": {
        source: "iana"
      },
      "application/rsd+xml": {
        source: "apache",
        compressible: true,
        extensions: ["rsd"]
      },
      "application/rss+xml": {
        source: "apache",
        compressible: true,
        extensions: ["rss"]
      },
      "application/rtf": {
        source: "iana",
        compressible: true,
        extensions: ["rtf"]
      },
      "application/rtploopback": {
        source: "iana"
      },
      "application/rtx": {
        source: "iana"
      },
      "application/samlassertion+xml": {
        source: "iana",
        compressible: true
      },
      "application/samlmetadata+xml": {
        source: "iana",
        compressible: true
      },
      "application/sarif+json": {
        source: "iana",
        compressible: true
      },
      "application/sarif-external-properties+json": {
        source: "iana",
        compressible: true
      },
      "application/sbe": {
        source: "iana"
      },
      "application/sbml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["sbml"]
      },
      "application/scaip+xml": {
        source: "iana",
        compressible: true
      },
      "application/scim+json": {
        source: "iana",
        compressible: true
      },
      "application/scvp-cv-request": {
        source: "iana",
        extensions: ["scq"]
      },
      "application/scvp-cv-response": {
        source: "iana",
        extensions: ["scs"]
      },
      "application/scvp-vp-request": {
        source: "iana",
        extensions: ["spq"]
      },
      "application/scvp-vp-response": {
        source: "iana",
        extensions: ["spp"]
      },
      "application/sdp": {
        source: "iana",
        extensions: ["sdp"]
      },
      "application/secevent+jwt": {
        source: "iana"
      },
      "application/senml+cbor": {
        source: "iana"
      },
      "application/senml+json": {
        source: "iana",
        compressible: true
      },
      "application/senml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["senmlx"]
      },
      "application/senml-etch+cbor": {
        source: "iana"
      },
      "application/senml-etch+json": {
        source: "iana",
        compressible: true
      },
      "application/senml-exi": {
        source: "iana"
      },
      "application/sensml+cbor": {
        source: "iana"
      },
      "application/sensml+json": {
        source: "iana",
        compressible: true
      },
      "application/sensml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["sensmlx"]
      },
      "application/sensml-exi": {
        source: "iana"
      },
      "application/sep+xml": {
        source: "iana",
        compressible: true
      },
      "application/sep-exi": {
        source: "iana"
      },
      "application/session-info": {
        source: "iana"
      },
      "application/set-payment": {
        source: "iana"
      },
      "application/set-payment-initiation": {
        source: "iana",
        extensions: ["setpay"]
      },
      "application/set-registration": {
        source: "iana"
      },
      "application/set-registration-initiation": {
        source: "iana",
        extensions: ["setreg"]
      },
      "application/sgml": {
        source: "iana"
      },
      "application/sgml-open-catalog": {
        source: "iana"
      },
      "application/shf+xml": {
        source: "iana",
        compressible: true,
        extensions: ["shf"]
      },
      "application/sieve": {
        source: "iana",
        extensions: ["siv", "sieve"]
      },
      "application/simple-filter+xml": {
        source: "iana",
        compressible: true
      },
      "application/simple-message-summary": {
        source: "iana"
      },
      "application/simplesymbolcontainer": {
        source: "iana"
      },
      "application/sipc": {
        source: "iana"
      },
      "application/slate": {
        source: "iana"
      },
      "application/smil": {
        source: "iana"
      },
      "application/smil+xml": {
        source: "iana",
        compressible: true,
        extensions: ["smi", "smil"]
      },
      "application/smpte336m": {
        source: "iana"
      },
      "application/soap+fastinfoset": {
        source: "iana"
      },
      "application/soap+xml": {
        source: "iana",
        compressible: true
      },
      "application/sparql-query": {
        source: "iana",
        extensions: ["rq"]
      },
      "application/sparql-results+xml": {
        source: "iana",
        compressible: true,
        extensions: ["srx"]
      },
      "application/spdx+json": {
        source: "iana",
        compressible: true
      },
      "application/spirits-event+xml": {
        source: "iana",
        compressible: true
      },
      "application/sql": {
        source: "iana"
      },
      "application/srgs": {
        source: "iana",
        extensions: ["gram"]
      },
      "application/srgs+xml": {
        source: "iana",
        compressible: true,
        extensions: ["grxml"]
      },
      "application/sru+xml": {
        source: "iana",
        compressible: true,
        extensions: ["sru"]
      },
      "application/ssdl+xml": {
        source: "apache",
        compressible: true,
        extensions: ["ssdl"]
      },
      "application/ssml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["ssml"]
      },
      "application/stix+json": {
        source: "iana",
        compressible: true
      },
      "application/swid+xml": {
        source: "iana",
        compressible: true,
        extensions: ["swidtag"]
      },
      "application/tamp-apex-update": {
        source: "iana"
      },
      "application/tamp-apex-update-confirm": {
        source: "iana"
      },
      "application/tamp-community-update": {
        source: "iana"
      },
      "application/tamp-community-update-confirm": {
        source: "iana"
      },
      "application/tamp-error": {
        source: "iana"
      },
      "application/tamp-sequence-adjust": {
        source: "iana"
      },
      "application/tamp-sequence-adjust-confirm": {
        source: "iana"
      },
      "application/tamp-status-query": {
        source: "iana"
      },
      "application/tamp-status-response": {
        source: "iana"
      },
      "application/tamp-update": {
        source: "iana"
      },
      "application/tamp-update-confirm": {
        source: "iana"
      },
      "application/tar": {
        compressible: true
      },
      "application/taxii+json": {
        source: "iana",
        compressible: true
      },
      "application/td+json": {
        source: "iana",
        compressible: true
      },
      "application/tei+xml": {
        source: "iana",
        compressible: true,
        extensions: ["tei", "teicorpus"]
      },
      "application/tetra_isi": {
        source: "iana"
      },
      "application/thraud+xml": {
        source: "iana",
        compressible: true,
        extensions: ["tfi"]
      },
      "application/timestamp-query": {
        source: "iana"
      },
      "application/timestamp-reply": {
        source: "iana"
      },
      "application/timestamped-data": {
        source: "iana",
        extensions: ["tsd"]
      },
      "application/tlsrpt+gzip": {
        source: "iana"
      },
      "application/tlsrpt+json": {
        source: "iana",
        compressible: true
      },
      "application/tnauthlist": {
        source: "iana"
      },
      "application/token-introspection+jwt": {
        source: "iana"
      },
      "application/toml": {
        compressible: true,
        extensions: ["toml"]
      },
      "application/trickle-ice-sdpfrag": {
        source: "iana"
      },
      "application/trig": {
        source: "iana",
        extensions: ["trig"]
      },
      "application/ttml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["ttml"]
      },
      "application/tve-trigger": {
        source: "iana"
      },
      "application/tzif": {
        source: "iana"
      },
      "application/tzif-leap": {
        source: "iana"
      },
      "application/ubjson": {
        compressible: false,
        extensions: ["ubj"]
      },
      "application/ulpfec": {
        source: "iana"
      },
      "application/urc-grpsheet+xml": {
        source: "iana",
        compressible: true
      },
      "application/urc-ressheet+xml": {
        source: "iana",
        compressible: true,
        extensions: ["rsheet"]
      },
      "application/urc-targetdesc+xml": {
        source: "iana",
        compressible: true,
        extensions: ["td"]
      },
      "application/urc-uisocketdesc+xml": {
        source: "iana",
        compressible: true
      },
      "application/vcard+json": {
        source: "iana",
        compressible: true
      },
      "application/vcard+xml": {
        source: "iana",
        compressible: true
      },
      "application/vemmi": {
        source: "iana"
      },
      "application/vividence.scriptfile": {
        source: "apache"
      },
      "application/vnd.1000minds.decision-model+xml": {
        source: "iana",
        compressible: true,
        extensions: ["1km"]
      },
      "application/vnd.3gpp-prose+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp-prose-pc3ch+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp-v2x-local-service-information": {
        source: "iana"
      },
      "application/vnd.3gpp.5gnas": {
        source: "iana"
      },
      "application/vnd.3gpp.access-transfer-events+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.bsf+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.gmop+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.gtpc": {
        source: "iana"
      },
      "application/vnd.3gpp.interworking-data": {
        source: "iana"
      },
      "application/vnd.3gpp.lpp": {
        source: "iana"
      },
      "application/vnd.3gpp.mc-signalling-ear": {
        source: "iana"
      },
      "application/vnd.3gpp.mcdata-affiliation-command+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcdata-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcdata-payload": {
        source: "iana"
      },
      "application/vnd.3gpp.mcdata-service-config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcdata-signalling": {
        source: "iana"
      },
      "application/vnd.3gpp.mcdata-ue-config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcdata-user-profile+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-affiliation-command+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-floor-request+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-location-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-mbms-usage-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-service-config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-signed+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-ue-config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-ue-init-config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcptt-user-profile+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-affiliation-command+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-affiliation-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-location-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-mbms-usage-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-service-config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-transmission-request+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-ue-config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mcvideo-user-profile+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.mid-call+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.ngap": {
        source: "iana"
      },
      "application/vnd.3gpp.pfcp": {
        source: "iana"
      },
      "application/vnd.3gpp.pic-bw-large": {
        source: "iana",
        extensions: ["plb"]
      },
      "application/vnd.3gpp.pic-bw-small": {
        source: "iana",
        extensions: ["psb"]
      },
      "application/vnd.3gpp.pic-bw-var": {
        source: "iana",
        extensions: ["pvb"]
      },
      "application/vnd.3gpp.s1ap": {
        source: "iana"
      },
      "application/vnd.3gpp.sms": {
        source: "iana"
      },
      "application/vnd.3gpp.sms+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.srvcc-ext+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.srvcc-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.state-and-event-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp.ussd+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp2.bcmcsinfo+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.3gpp2.sms": {
        source: "iana"
      },
      "application/vnd.3gpp2.tcap": {
        source: "iana",
        extensions: ["tcap"]
      },
      "application/vnd.3lightssoftware.imagescal": {
        source: "iana"
      },
      "application/vnd.3m.post-it-notes": {
        source: "iana",
        extensions: ["pwn"]
      },
      "application/vnd.accpac.simply.aso": {
        source: "iana",
        extensions: ["aso"]
      },
      "application/vnd.accpac.simply.imp": {
        source: "iana",
        extensions: ["imp"]
      },
      "application/vnd.acucobol": {
        source: "iana",
        extensions: ["acu"]
      },
      "application/vnd.acucorp": {
        source: "iana",
        extensions: ["atc", "acutc"]
      },
      "application/vnd.adobe.air-application-installer-package+zip": {
        source: "apache",
        compressible: false,
        extensions: ["air"]
      },
      "application/vnd.adobe.flash.movie": {
        source: "iana"
      },
      "application/vnd.adobe.formscentral.fcdt": {
        source: "iana",
        extensions: ["fcdt"]
      },
      "application/vnd.adobe.fxp": {
        source: "iana",
        extensions: ["fxp", "fxpl"]
      },
      "application/vnd.adobe.partial-upload": {
        source: "iana"
      },
      "application/vnd.adobe.xdp+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xdp"]
      },
      "application/vnd.adobe.xfdf": {
        source: "iana",
        extensions: ["xfdf"]
      },
      "application/vnd.aether.imp": {
        source: "iana"
      },
      "application/vnd.afpc.afplinedata": {
        source: "iana"
      },
      "application/vnd.afpc.afplinedata-pagedef": {
        source: "iana"
      },
      "application/vnd.afpc.cmoca-cmresource": {
        source: "iana"
      },
      "application/vnd.afpc.foca-charset": {
        source: "iana"
      },
      "application/vnd.afpc.foca-codedfont": {
        source: "iana"
      },
      "application/vnd.afpc.foca-codepage": {
        source: "iana"
      },
      "application/vnd.afpc.modca": {
        source: "iana"
      },
      "application/vnd.afpc.modca-cmtable": {
        source: "iana"
      },
      "application/vnd.afpc.modca-formdef": {
        source: "iana"
      },
      "application/vnd.afpc.modca-mediummap": {
        source: "iana"
      },
      "application/vnd.afpc.modca-objectcontainer": {
        source: "iana"
      },
      "application/vnd.afpc.modca-overlay": {
        source: "iana"
      },
      "application/vnd.afpc.modca-pagesegment": {
        source: "iana"
      },
      "application/vnd.age": {
        source: "iana",
        extensions: ["age"]
      },
      "application/vnd.ah-barcode": {
        source: "iana"
      },
      "application/vnd.ahead.space": {
        source: "iana",
        extensions: ["ahead"]
      },
      "application/vnd.airzip.filesecure.azf": {
        source: "iana",
        extensions: ["azf"]
      },
      "application/vnd.airzip.filesecure.azs": {
        source: "iana",
        extensions: ["azs"]
      },
      "application/vnd.amadeus+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.amazon.ebook": {
        source: "apache",
        extensions: ["azw"]
      },
      "application/vnd.amazon.mobi8-ebook": {
        source: "iana"
      },
      "application/vnd.americandynamics.acc": {
        source: "iana",
        extensions: ["acc"]
      },
      "application/vnd.amiga.ami": {
        source: "iana",
        extensions: ["ami"]
      },
      "application/vnd.amundsen.maze+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.android.ota": {
        source: "iana"
      },
      "application/vnd.android.package-archive": {
        source: "apache",
        compressible: false,
        extensions: ["apk"]
      },
      "application/vnd.anki": {
        source: "iana"
      },
      "application/vnd.anser-web-certificate-issue-initiation": {
        source: "iana",
        extensions: ["cii"]
      },
      "application/vnd.anser-web-funds-transfer-initiation": {
        source: "apache",
        extensions: ["fti"]
      },
      "application/vnd.antix.game-component": {
        source: "iana",
        extensions: ["atx"]
      },
      "application/vnd.apache.arrow.file": {
        source: "iana"
      },
      "application/vnd.apache.arrow.stream": {
        source: "iana"
      },
      "application/vnd.apache.thrift.binary": {
        source: "iana"
      },
      "application/vnd.apache.thrift.compact": {
        source: "iana"
      },
      "application/vnd.apache.thrift.json": {
        source: "iana"
      },
      "application/vnd.api+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.aplextor.warrp+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.apothekende.reservation+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.apple.installer+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mpkg"]
      },
      "application/vnd.apple.keynote": {
        source: "iana",
        extensions: ["key"]
      },
      "application/vnd.apple.mpegurl": {
        source: "iana",
        extensions: ["m3u8"]
      },
      "application/vnd.apple.numbers": {
        source: "iana",
        extensions: ["numbers"]
      },
      "application/vnd.apple.pages": {
        source: "iana",
        extensions: ["pages"]
      },
      "application/vnd.apple.pkpass": {
        compressible: false,
        extensions: ["pkpass"]
      },
      "application/vnd.arastra.swi": {
        source: "iana"
      },
      "application/vnd.aristanetworks.swi": {
        source: "iana",
        extensions: ["swi"]
      },
      "application/vnd.artisan+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.artsquare": {
        source: "iana"
      },
      "application/vnd.astraea-software.iota": {
        source: "iana",
        extensions: ["iota"]
      },
      "application/vnd.audiograph": {
        source: "iana",
        extensions: ["aep"]
      },
      "application/vnd.autopackage": {
        source: "iana"
      },
      "application/vnd.avalon+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.avistar+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.balsamiq.bmml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["bmml"]
      },
      "application/vnd.balsamiq.bmpr": {
        source: "iana"
      },
      "application/vnd.banana-accounting": {
        source: "iana"
      },
      "application/vnd.bbf.usp.error": {
        source: "iana"
      },
      "application/vnd.bbf.usp.msg": {
        source: "iana"
      },
      "application/vnd.bbf.usp.msg+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.bekitzur-stech+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.bint.med-content": {
        source: "iana"
      },
      "application/vnd.biopax.rdf+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.blink-idb-value-wrapper": {
        source: "iana"
      },
      "application/vnd.blueice.multipass": {
        source: "iana",
        extensions: ["mpm"]
      },
      "application/vnd.bluetooth.ep.oob": {
        source: "iana"
      },
      "application/vnd.bluetooth.le.oob": {
        source: "iana"
      },
      "application/vnd.bmi": {
        source: "iana",
        extensions: ["bmi"]
      },
      "application/vnd.bpf": {
        source: "iana"
      },
      "application/vnd.bpf3": {
        source: "iana"
      },
      "application/vnd.businessobjects": {
        source: "iana",
        extensions: ["rep"]
      },
      "application/vnd.byu.uapi+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.cab-jscript": {
        source: "iana"
      },
      "application/vnd.canon-cpdl": {
        source: "iana"
      },
      "application/vnd.canon-lips": {
        source: "iana"
      },
      "application/vnd.capasystems-pg+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.cendio.thinlinc.clientconf": {
        source: "iana"
      },
      "application/vnd.century-systems.tcp_stream": {
        source: "iana"
      },
      "application/vnd.chemdraw+xml": {
        source: "iana",
        compressible: true,
        extensions: ["cdxml"]
      },
      "application/vnd.chess-pgn": {
        source: "iana"
      },
      "application/vnd.chipnuts.karaoke-mmd": {
        source: "iana",
        extensions: ["mmd"]
      },
      "application/vnd.ciedi": {
        source: "iana"
      },
      "application/vnd.cinderella": {
        source: "iana",
        extensions: ["cdy"]
      },
      "application/vnd.cirpack.isdn-ext": {
        source: "iana"
      },
      "application/vnd.citationstyles.style+xml": {
        source: "iana",
        compressible: true,
        extensions: ["csl"]
      },
      "application/vnd.claymore": {
        source: "iana",
        extensions: ["cla"]
      },
      "application/vnd.cloanto.rp9": {
        source: "iana",
        extensions: ["rp9"]
      },
      "application/vnd.clonk.c4group": {
        source: "iana",
        extensions: ["c4g", "c4d", "c4f", "c4p", "c4u"]
      },
      "application/vnd.cluetrust.cartomobile-config": {
        source: "iana",
        extensions: ["c11amc"]
      },
      "application/vnd.cluetrust.cartomobile-config-pkg": {
        source: "iana",
        extensions: ["c11amz"]
      },
      "application/vnd.coffeescript": {
        source: "iana"
      },
      "application/vnd.collabio.xodocuments.document": {
        source: "iana"
      },
      "application/vnd.collabio.xodocuments.document-template": {
        source: "iana"
      },
      "application/vnd.collabio.xodocuments.presentation": {
        source: "iana"
      },
      "application/vnd.collabio.xodocuments.presentation-template": {
        source: "iana"
      },
      "application/vnd.collabio.xodocuments.spreadsheet": {
        source: "iana"
      },
      "application/vnd.collabio.xodocuments.spreadsheet-template": {
        source: "iana"
      },
      "application/vnd.collection+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.collection.doc+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.collection.next+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.comicbook+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.comicbook-rar": {
        source: "iana"
      },
      "application/vnd.commerce-battelle": {
        source: "iana"
      },
      "application/vnd.commonspace": {
        source: "iana",
        extensions: ["csp"]
      },
      "application/vnd.contact.cmsg": {
        source: "iana",
        extensions: ["cdbcmsg"]
      },
      "application/vnd.coreos.ignition+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.cosmocaller": {
        source: "iana",
        extensions: ["cmc"]
      },
      "application/vnd.crick.clicker": {
        source: "iana",
        extensions: ["clkx"]
      },
      "application/vnd.crick.clicker.keyboard": {
        source: "iana",
        extensions: ["clkk"]
      },
      "application/vnd.crick.clicker.palette": {
        source: "iana",
        extensions: ["clkp"]
      },
      "application/vnd.crick.clicker.template": {
        source: "iana",
        extensions: ["clkt"]
      },
      "application/vnd.crick.clicker.wordbank": {
        source: "iana",
        extensions: ["clkw"]
      },
      "application/vnd.criticaltools.wbs+xml": {
        source: "iana",
        compressible: true,
        extensions: ["wbs"]
      },
      "application/vnd.cryptii.pipe+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.crypto-shade-file": {
        source: "iana"
      },
      "application/vnd.cryptomator.encrypted": {
        source: "iana"
      },
      "application/vnd.cryptomator.vault": {
        source: "iana"
      },
      "application/vnd.ctc-posml": {
        source: "iana",
        extensions: ["pml"]
      },
      "application/vnd.ctct.ws+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.cups-pdf": {
        source: "iana"
      },
      "application/vnd.cups-postscript": {
        source: "iana"
      },
      "application/vnd.cups-ppd": {
        source: "iana",
        extensions: ["ppd"]
      },
      "application/vnd.cups-raster": {
        source: "iana"
      },
      "application/vnd.cups-raw": {
        source: "iana"
      },
      "application/vnd.curl": {
        source: "iana"
      },
      "application/vnd.curl.car": {
        source: "apache",
        extensions: ["car"]
      },
      "application/vnd.curl.pcurl": {
        source: "apache",
        extensions: ["pcurl"]
      },
      "application/vnd.cyan.dean.root+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.cybank": {
        source: "iana"
      },
      "application/vnd.cyclonedx+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.cyclonedx+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.d2l.coursepackage1p0+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.d3m-dataset": {
        source: "iana"
      },
      "application/vnd.d3m-problem": {
        source: "iana"
      },
      "application/vnd.dart": {
        source: "iana",
        compressible: true,
        extensions: ["dart"]
      },
      "application/vnd.data-vision.rdz": {
        source: "iana",
        extensions: ["rdz"]
      },
      "application/vnd.datapackage+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dataresource+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dbf": {
        source: "iana",
        extensions: ["dbf"]
      },
      "application/vnd.debian.binary-package": {
        source: "iana"
      },
      "application/vnd.dece.data": {
        source: "iana",
        extensions: ["uvf", "uvvf", "uvd", "uvvd"]
      },
      "application/vnd.dece.ttml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["uvt", "uvvt"]
      },
      "application/vnd.dece.unspecified": {
        source: "iana",
        extensions: ["uvx", "uvvx"]
      },
      "application/vnd.dece.zip": {
        source: "iana",
        extensions: ["uvz", "uvvz"]
      },
      "application/vnd.denovo.fcselayout-link": {
        source: "iana",
        extensions: ["fe_launch"]
      },
      "application/vnd.desmume.movie": {
        source: "iana"
      },
      "application/vnd.dir-bi.plate-dl-nosuffix": {
        source: "iana"
      },
      "application/vnd.dm.delegation+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dna": {
        source: "iana",
        extensions: ["dna"]
      },
      "application/vnd.document+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dolby.mlp": {
        source: "apache",
        extensions: ["mlp"]
      },
      "application/vnd.dolby.mobile.1": {
        source: "iana"
      },
      "application/vnd.dolby.mobile.2": {
        source: "iana"
      },
      "application/vnd.doremir.scorecloud-binary-document": {
        source: "iana"
      },
      "application/vnd.dpgraph": {
        source: "iana",
        extensions: ["dpg"]
      },
      "application/vnd.dreamfactory": {
        source: "iana",
        extensions: ["dfac"]
      },
      "application/vnd.drive+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ds-keypoint": {
        source: "apache",
        extensions: ["kpxx"]
      },
      "application/vnd.dtg.local": {
        source: "iana"
      },
      "application/vnd.dtg.local.flash": {
        source: "iana"
      },
      "application/vnd.dtg.local.html": {
        source: "iana"
      },
      "application/vnd.dvb.ait": {
        source: "iana",
        extensions: ["ait"]
      },
      "application/vnd.dvb.dvbisl+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.dvbj": {
        source: "iana"
      },
      "application/vnd.dvb.esgcontainer": {
        source: "iana"
      },
      "application/vnd.dvb.ipdcdftnotifaccess": {
        source: "iana"
      },
      "application/vnd.dvb.ipdcesgaccess": {
        source: "iana"
      },
      "application/vnd.dvb.ipdcesgaccess2": {
        source: "iana"
      },
      "application/vnd.dvb.ipdcesgpdd": {
        source: "iana"
      },
      "application/vnd.dvb.ipdcroaming": {
        source: "iana"
      },
      "application/vnd.dvb.iptv.alfec-base": {
        source: "iana"
      },
      "application/vnd.dvb.iptv.alfec-enhancement": {
        source: "iana"
      },
      "application/vnd.dvb.notif-aggregate-root+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.notif-container+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.notif-generic+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.notif-ia-msglist+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.notif-ia-registration-request+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.notif-ia-registration-response+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.notif-init+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.dvb.pfr": {
        source: "iana"
      },
      "application/vnd.dvb.service": {
        source: "iana",
        extensions: ["svc"]
      },
      "application/vnd.dxr": {
        source: "iana"
      },
      "application/vnd.dynageo": {
        source: "iana",
        extensions: ["geo"]
      },
      "application/vnd.dzr": {
        source: "iana"
      },
      "application/vnd.easykaraoke.cdgdownload": {
        source: "iana"
      },
      "application/vnd.ecdis-update": {
        source: "iana"
      },
      "application/vnd.ecip.rlp": {
        source: "iana"
      },
      "application/vnd.eclipse.ditto+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ecowin.chart": {
        source: "iana",
        extensions: ["mag"]
      },
      "application/vnd.ecowin.filerequest": {
        source: "iana"
      },
      "application/vnd.ecowin.fileupdate": {
        source: "iana"
      },
      "application/vnd.ecowin.series": {
        source: "iana"
      },
      "application/vnd.ecowin.seriesrequest": {
        source: "iana"
      },
      "application/vnd.ecowin.seriesupdate": {
        source: "iana"
      },
      "application/vnd.efi.img": {
        source: "iana"
      },
      "application/vnd.efi.iso": {
        source: "iana"
      },
      "application/vnd.emclient.accessrequest+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.enliven": {
        source: "iana",
        extensions: ["nml"]
      },
      "application/vnd.enphase.envoy": {
        source: "iana"
      },
      "application/vnd.eprints.data+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.epson.esf": {
        source: "iana",
        extensions: ["esf"]
      },
      "application/vnd.epson.msf": {
        source: "iana",
        extensions: ["msf"]
      },
      "application/vnd.epson.quickanime": {
        source: "iana",
        extensions: ["qam"]
      },
      "application/vnd.epson.salt": {
        source: "iana",
        extensions: ["slt"]
      },
      "application/vnd.epson.ssf": {
        source: "iana",
        extensions: ["ssf"]
      },
      "application/vnd.ericsson.quickcall": {
        source: "iana"
      },
      "application/vnd.espass-espass+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.eszigno3+xml": {
        source: "iana",
        compressible: true,
        extensions: ["es3", "et3"]
      },
      "application/vnd.etsi.aoc+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.asic-e+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.etsi.asic-s+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.etsi.cug+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvcommand+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvdiscovery+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvprofile+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvsad-bc+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvsad-cod+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvsad-npvr+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvservice+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvsync+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.iptvueprofile+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.mcid+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.mheg5": {
        source: "iana"
      },
      "application/vnd.etsi.overload-control-policy-dataset+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.pstn+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.sci+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.simservs+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.timestamp-token": {
        source: "iana"
      },
      "application/vnd.etsi.tsl+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.etsi.tsl.der": {
        source: "iana"
      },
      "application/vnd.eu.kasparian.car+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.eudora.data": {
        source: "iana"
      },
      "application/vnd.evolv.ecig.profile": {
        source: "iana"
      },
      "application/vnd.evolv.ecig.settings": {
        source: "iana"
      },
      "application/vnd.evolv.ecig.theme": {
        source: "iana"
      },
      "application/vnd.exstream-empower+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.exstream-package": {
        source: "iana"
      },
      "application/vnd.ezpix-album": {
        source: "iana",
        extensions: ["ez2"]
      },
      "application/vnd.ezpix-package": {
        source: "iana",
        extensions: ["ez3"]
      },
      "application/vnd.f-secure.mobile": {
        source: "iana"
      },
      "application/vnd.familysearch.gedcom+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.fastcopy-disk-image": {
        source: "iana"
      },
      "application/vnd.fdf": {
        source: "iana",
        extensions: ["fdf"]
      },
      "application/vnd.fdsn.mseed": {
        source: "iana",
        extensions: ["mseed"]
      },
      "application/vnd.fdsn.seed": {
        source: "iana",
        extensions: ["seed", "dataless"]
      },
      "application/vnd.ffsns": {
        source: "iana"
      },
      "application/vnd.ficlab.flb+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.filmit.zfc": {
        source: "iana"
      },
      "application/vnd.fints": {
        source: "iana"
      },
      "application/vnd.firemonkeys.cloudcell": {
        source: "iana"
      },
      "application/vnd.flographit": {
        source: "iana",
        extensions: ["gph"]
      },
      "application/vnd.fluxtime.clip": {
        source: "iana",
        extensions: ["ftc"]
      },
      "application/vnd.font-fontforge-sfd": {
        source: "iana"
      },
      "application/vnd.framemaker": {
        source: "iana",
        extensions: ["fm", "frame", "maker", "book"]
      },
      "application/vnd.frogans.fnc": {
        source: "iana",
        extensions: ["fnc"]
      },
      "application/vnd.frogans.ltf": {
        source: "iana",
        extensions: ["ltf"]
      },
      "application/vnd.fsc.weblaunch": {
        source: "iana",
        extensions: ["fsc"]
      },
      "application/vnd.fujifilm.fb.docuworks": {
        source: "iana"
      },
      "application/vnd.fujifilm.fb.docuworks.binder": {
        source: "iana"
      },
      "application/vnd.fujifilm.fb.docuworks.container": {
        source: "iana"
      },
      "application/vnd.fujifilm.fb.jfi+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.fujitsu.oasys": {
        source: "iana",
        extensions: ["oas"]
      },
      "application/vnd.fujitsu.oasys2": {
        source: "iana",
        extensions: ["oa2"]
      },
      "application/vnd.fujitsu.oasys3": {
        source: "iana",
        extensions: ["oa3"]
      },
      "application/vnd.fujitsu.oasysgp": {
        source: "iana",
        extensions: ["fg5"]
      },
      "application/vnd.fujitsu.oasysprs": {
        source: "iana",
        extensions: ["bh2"]
      },
      "application/vnd.fujixerox.art-ex": {
        source: "iana"
      },
      "application/vnd.fujixerox.art4": {
        source: "iana"
      },
      "application/vnd.fujixerox.ddd": {
        source: "iana",
        extensions: ["ddd"]
      },
      "application/vnd.fujixerox.docuworks": {
        source: "iana",
        extensions: ["xdw"]
      },
      "application/vnd.fujixerox.docuworks.binder": {
        source: "iana",
        extensions: ["xbd"]
      },
      "application/vnd.fujixerox.docuworks.container": {
        source: "iana"
      },
      "application/vnd.fujixerox.hbpl": {
        source: "iana"
      },
      "application/vnd.fut-misnet": {
        source: "iana"
      },
      "application/vnd.futoin+cbor": {
        source: "iana"
      },
      "application/vnd.futoin+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.fuzzysheet": {
        source: "iana",
        extensions: ["fzs"]
      },
      "application/vnd.genomatix.tuxedo": {
        source: "iana",
        extensions: ["txd"]
      },
      "application/vnd.gentics.grd+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.geo+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.geocube+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.geogebra.file": {
        source: "iana",
        extensions: ["ggb"]
      },
      "application/vnd.geogebra.slides": {
        source: "iana"
      },
      "application/vnd.geogebra.tool": {
        source: "iana",
        extensions: ["ggt"]
      },
      "application/vnd.geometry-explorer": {
        source: "iana",
        extensions: ["gex", "gre"]
      },
      "application/vnd.geonext": {
        source: "iana",
        extensions: ["gxt"]
      },
      "application/vnd.geoplan": {
        source: "iana",
        extensions: ["g2w"]
      },
      "application/vnd.geospace": {
        source: "iana",
        extensions: ["g3w"]
      },
      "application/vnd.gerber": {
        source: "iana"
      },
      "application/vnd.globalplatform.card-content-mgt": {
        source: "iana"
      },
      "application/vnd.globalplatform.card-content-mgt-response": {
        source: "iana"
      },
      "application/vnd.gmx": {
        source: "iana",
        extensions: ["gmx"]
      },
      "application/vnd.google-apps.document": {
        compressible: false,
        extensions: ["gdoc"]
      },
      "application/vnd.google-apps.presentation": {
        compressible: false,
        extensions: ["gslides"]
      },
      "application/vnd.google-apps.spreadsheet": {
        compressible: false,
        extensions: ["gsheet"]
      },
      "application/vnd.google-earth.kml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["kml"]
      },
      "application/vnd.google-earth.kmz": {
        source: "iana",
        compressible: false,
        extensions: ["kmz"]
      },
      "application/vnd.gov.sk.e-form+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.gov.sk.e-form+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.gov.sk.xmldatacontainer+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.grafeq": {
        source: "iana",
        extensions: ["gqf", "gqs"]
      },
      "application/vnd.gridmp": {
        source: "iana"
      },
      "application/vnd.groove-account": {
        source: "iana",
        extensions: ["gac"]
      },
      "application/vnd.groove-help": {
        source: "iana",
        extensions: ["ghf"]
      },
      "application/vnd.groove-identity-message": {
        source: "iana",
        extensions: ["gim"]
      },
      "application/vnd.groove-injector": {
        source: "iana",
        extensions: ["grv"]
      },
      "application/vnd.groove-tool-message": {
        source: "iana",
        extensions: ["gtm"]
      },
      "application/vnd.groove-tool-template": {
        source: "iana",
        extensions: ["tpl"]
      },
      "application/vnd.groove-vcard": {
        source: "iana",
        extensions: ["vcg"]
      },
      "application/vnd.hal+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.hal+xml": {
        source: "iana",
        compressible: true,
        extensions: ["hal"]
      },
      "application/vnd.handheld-entertainment+xml": {
        source: "iana",
        compressible: true,
        extensions: ["zmm"]
      },
      "application/vnd.hbci": {
        source: "iana",
        extensions: ["hbci"]
      },
      "application/vnd.hc+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.hcl-bireports": {
        source: "iana"
      },
      "application/vnd.hdt": {
        source: "iana"
      },
      "application/vnd.heroku+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.hhe.lesson-player": {
        source: "iana",
        extensions: ["les"]
      },
      "application/vnd.hl7cda+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/vnd.hl7v2+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/vnd.hp-hpgl": {
        source: "iana",
        extensions: ["hpgl"]
      },
      "application/vnd.hp-hpid": {
        source: "iana",
        extensions: ["hpid"]
      },
      "application/vnd.hp-hps": {
        source: "iana",
        extensions: ["hps"]
      },
      "application/vnd.hp-jlyt": {
        source: "iana",
        extensions: ["jlt"]
      },
      "application/vnd.hp-pcl": {
        source: "iana",
        extensions: ["pcl"]
      },
      "application/vnd.hp-pclxl": {
        source: "iana",
        extensions: ["pclxl"]
      },
      "application/vnd.httphone": {
        source: "iana"
      },
      "application/vnd.hydrostatix.sof-data": {
        source: "iana",
        extensions: ["sfd-hdstx"]
      },
      "application/vnd.hyper+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.hyper-item+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.hyperdrive+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.hzn-3d-crossword": {
        source: "iana"
      },
      "application/vnd.ibm.afplinedata": {
        source: "iana"
      },
      "application/vnd.ibm.electronic-media": {
        source: "iana"
      },
      "application/vnd.ibm.minipay": {
        source: "iana",
        extensions: ["mpy"]
      },
      "application/vnd.ibm.modcap": {
        source: "iana",
        extensions: ["afp", "listafp", "list3820"]
      },
      "application/vnd.ibm.rights-management": {
        source: "iana",
        extensions: ["irm"]
      },
      "application/vnd.ibm.secure-container": {
        source: "iana",
        extensions: ["sc"]
      },
      "application/vnd.iccprofile": {
        source: "iana",
        extensions: ["icc", "icm"]
      },
      "application/vnd.ieee.1905": {
        source: "iana"
      },
      "application/vnd.igloader": {
        source: "iana",
        extensions: ["igl"]
      },
      "application/vnd.imagemeter.folder+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.imagemeter.image+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.immervision-ivp": {
        source: "iana",
        extensions: ["ivp"]
      },
      "application/vnd.immervision-ivu": {
        source: "iana",
        extensions: ["ivu"]
      },
      "application/vnd.ims.imsccv1p1": {
        source: "iana"
      },
      "application/vnd.ims.imsccv1p2": {
        source: "iana"
      },
      "application/vnd.ims.imsccv1p3": {
        source: "iana"
      },
      "application/vnd.ims.lis.v2.result+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ims.lti.v2.toolconsumerprofile+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ims.lti.v2.toolproxy+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ims.lti.v2.toolproxy.id+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ims.lti.v2.toolsettings+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ims.lti.v2.toolsettings.simple+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.informedcontrol.rms+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.informix-visionary": {
        source: "iana"
      },
      "application/vnd.infotech.project": {
        source: "iana"
      },
      "application/vnd.infotech.project+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.innopath.wamp.notification": {
        source: "iana"
      },
      "application/vnd.insors.igm": {
        source: "iana",
        extensions: ["igm"]
      },
      "application/vnd.intercon.formnet": {
        source: "iana",
        extensions: ["xpw", "xpx"]
      },
      "application/vnd.intergeo": {
        source: "iana",
        extensions: ["i2g"]
      },
      "application/vnd.intertrust.digibox": {
        source: "iana"
      },
      "application/vnd.intertrust.nncp": {
        source: "iana"
      },
      "application/vnd.intu.qbo": {
        source: "iana",
        extensions: ["qbo"]
      },
      "application/vnd.intu.qfx": {
        source: "iana",
        extensions: ["qfx"]
      },
      "application/vnd.iptc.g2.catalogitem+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.iptc.g2.conceptitem+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.iptc.g2.knowledgeitem+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.iptc.g2.newsitem+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.iptc.g2.newsmessage+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.iptc.g2.packageitem+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.iptc.g2.planningitem+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ipunplugged.rcprofile": {
        source: "iana",
        extensions: ["rcprofile"]
      },
      "application/vnd.irepository.package+xml": {
        source: "iana",
        compressible: true,
        extensions: ["irp"]
      },
      "application/vnd.is-xpr": {
        source: "iana",
        extensions: ["xpr"]
      },
      "application/vnd.isac.fcs": {
        source: "iana",
        extensions: ["fcs"]
      },
      "application/vnd.iso11783-10+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.jam": {
        source: "iana",
        extensions: ["jam"]
      },
      "application/vnd.japannet-directory-service": {
        source: "iana"
      },
      "application/vnd.japannet-jpnstore-wakeup": {
        source: "iana"
      },
      "application/vnd.japannet-payment-wakeup": {
        source: "iana"
      },
      "application/vnd.japannet-registration": {
        source: "iana"
      },
      "application/vnd.japannet-registration-wakeup": {
        source: "iana"
      },
      "application/vnd.japannet-setstore-wakeup": {
        source: "iana"
      },
      "application/vnd.japannet-verification": {
        source: "iana"
      },
      "application/vnd.japannet-verification-wakeup": {
        source: "iana"
      },
      "application/vnd.jcp.javame.midlet-rms": {
        source: "iana",
        extensions: ["rms"]
      },
      "application/vnd.jisp": {
        source: "iana",
        extensions: ["jisp"]
      },
      "application/vnd.joost.joda-archive": {
        source: "iana",
        extensions: ["joda"]
      },
      "application/vnd.jsk.isdn-ngn": {
        source: "iana"
      },
      "application/vnd.kahootz": {
        source: "iana",
        extensions: ["ktz", "ktr"]
      },
      "application/vnd.kde.karbon": {
        source: "iana",
        extensions: ["karbon"]
      },
      "application/vnd.kde.kchart": {
        source: "iana",
        extensions: ["chrt"]
      },
      "application/vnd.kde.kformula": {
        source: "iana",
        extensions: ["kfo"]
      },
      "application/vnd.kde.kivio": {
        source: "iana",
        extensions: ["flw"]
      },
      "application/vnd.kde.kontour": {
        source: "iana",
        extensions: ["kon"]
      },
      "application/vnd.kde.kpresenter": {
        source: "iana",
        extensions: ["kpr", "kpt"]
      },
      "application/vnd.kde.kspread": {
        source: "iana",
        extensions: ["ksp"]
      },
      "application/vnd.kde.kword": {
        source: "iana",
        extensions: ["kwd", "kwt"]
      },
      "application/vnd.kenameaapp": {
        source: "iana",
        extensions: ["htke"]
      },
      "application/vnd.kidspiration": {
        source: "iana",
        extensions: ["kia"]
      },
      "application/vnd.kinar": {
        source: "iana",
        extensions: ["kne", "knp"]
      },
      "application/vnd.koan": {
        source: "iana",
        extensions: ["skp", "skd", "skt", "skm"]
      },
      "application/vnd.kodak-descriptor": {
        source: "iana",
        extensions: ["sse"]
      },
      "application/vnd.las": {
        source: "iana"
      },
      "application/vnd.las.las+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.las.las+xml": {
        source: "iana",
        compressible: true,
        extensions: ["lasxml"]
      },
      "application/vnd.laszip": {
        source: "iana"
      },
      "application/vnd.leap+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.liberty-request+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.llamagraphics.life-balance.desktop": {
        source: "iana",
        extensions: ["lbd"]
      },
      "application/vnd.llamagraphics.life-balance.exchange+xml": {
        source: "iana",
        compressible: true,
        extensions: ["lbe"]
      },
      "application/vnd.logipipe.circuit+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.loom": {
        source: "iana"
      },
      "application/vnd.lotus-1-2-3": {
        source: "iana",
        extensions: ["123"]
      },
      "application/vnd.lotus-approach": {
        source: "iana",
        extensions: ["apr"]
      },
      "application/vnd.lotus-freelance": {
        source: "iana",
        extensions: ["pre"]
      },
      "application/vnd.lotus-notes": {
        source: "iana",
        extensions: ["nsf"]
      },
      "application/vnd.lotus-organizer": {
        source: "iana",
        extensions: ["org"]
      },
      "application/vnd.lotus-screencam": {
        source: "iana",
        extensions: ["scm"]
      },
      "application/vnd.lotus-wordpro": {
        source: "iana",
        extensions: ["lwp"]
      },
      "application/vnd.macports.portpkg": {
        source: "iana",
        extensions: ["portpkg"]
      },
      "application/vnd.mapbox-vector-tile": {
        source: "iana",
        extensions: ["mvt"]
      },
      "application/vnd.marlin.drm.actiontoken+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.marlin.drm.conftoken+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.marlin.drm.license+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.marlin.drm.mdcf": {
        source: "iana"
      },
      "application/vnd.mason+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.maxar.archive.3tz+zip": {
        source: "iana",
        compressible: false
      },
      "application/vnd.maxmind.maxmind-db": {
        source: "iana"
      },
      "application/vnd.mcd": {
        source: "iana",
        extensions: ["mcd"]
      },
      "application/vnd.medcalcdata": {
        source: "iana",
        extensions: ["mc1"]
      },
      "application/vnd.mediastation.cdkey": {
        source: "iana",
        extensions: ["cdkey"]
      },
      "application/vnd.meridian-slingshot": {
        source: "iana"
      },
      "application/vnd.mfer": {
        source: "iana",
        extensions: ["mwf"]
      },
      "application/vnd.mfmp": {
        source: "iana",
        extensions: ["mfm"]
      },
      "application/vnd.micro+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.micrografx.flo": {
        source: "iana",
        extensions: ["flo"]
      },
      "application/vnd.micrografx.igx": {
        source: "iana",
        extensions: ["igx"]
      },
      "application/vnd.microsoft.portable-executable": {
        source: "iana"
      },
      "application/vnd.microsoft.windows.thumbnail-cache": {
        source: "iana"
      },
      "application/vnd.miele+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.mif": {
        source: "iana",
        extensions: ["mif"]
      },
      "application/vnd.minisoft-hp3000-save": {
        source: "iana"
      },
      "application/vnd.mitsubishi.misty-guard.trustweb": {
        source: "iana"
      },
      "application/vnd.mobius.daf": {
        source: "iana",
        extensions: ["daf"]
      },
      "application/vnd.mobius.dis": {
        source: "iana",
        extensions: ["dis"]
      },
      "application/vnd.mobius.mbk": {
        source: "iana",
        extensions: ["mbk"]
      },
      "application/vnd.mobius.mqy": {
        source: "iana",
        extensions: ["mqy"]
      },
      "application/vnd.mobius.msl": {
        source: "iana",
        extensions: ["msl"]
      },
      "application/vnd.mobius.plc": {
        source: "iana",
        extensions: ["plc"]
      },
      "application/vnd.mobius.txf": {
        source: "iana",
        extensions: ["txf"]
      },
      "application/vnd.mophun.application": {
        source: "iana",
        extensions: ["mpn"]
      },
      "application/vnd.mophun.certificate": {
        source: "iana",
        extensions: ["mpc"]
      },
      "application/vnd.motorola.flexsuite": {
        source: "iana"
      },
      "application/vnd.motorola.flexsuite.adsi": {
        source: "iana"
      },
      "application/vnd.motorola.flexsuite.fis": {
        source: "iana"
      },
      "application/vnd.motorola.flexsuite.gotap": {
        source: "iana"
      },
      "application/vnd.motorola.flexsuite.kmr": {
        source: "iana"
      },
      "application/vnd.motorola.flexsuite.ttc": {
        source: "iana"
      },
      "application/vnd.motorola.flexsuite.wem": {
        source: "iana"
      },
      "application/vnd.motorola.iprm": {
        source: "iana"
      },
      "application/vnd.mozilla.xul+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xul"]
      },
      "application/vnd.ms-3mfdocument": {
        source: "iana"
      },
      "application/vnd.ms-artgalry": {
        source: "iana",
        extensions: ["cil"]
      },
      "application/vnd.ms-asf": {
        source: "iana"
      },
      "application/vnd.ms-cab-compressed": {
        source: "iana",
        extensions: ["cab"]
      },
      "application/vnd.ms-color.iccprofile": {
        source: "apache"
      },
      "application/vnd.ms-excel": {
        source: "iana",
        compressible: false,
        extensions: ["xls", "xlm", "xla", "xlc", "xlt", "xlw"]
      },
      "application/vnd.ms-excel.addin.macroenabled.12": {
        source: "iana",
        extensions: ["xlam"]
      },
      "application/vnd.ms-excel.sheet.binary.macroenabled.12": {
        source: "iana",
        extensions: ["xlsb"]
      },
      "application/vnd.ms-excel.sheet.macroenabled.12": {
        source: "iana",
        extensions: ["xlsm"]
      },
      "application/vnd.ms-excel.template.macroenabled.12": {
        source: "iana",
        extensions: ["xltm"]
      },
      "application/vnd.ms-fontobject": {
        source: "iana",
        compressible: true,
        extensions: ["eot"]
      },
      "application/vnd.ms-htmlhelp": {
        source: "iana",
        extensions: ["chm"]
      },
      "application/vnd.ms-ims": {
        source: "iana",
        extensions: ["ims"]
      },
      "application/vnd.ms-lrm": {
        source: "iana",
        extensions: ["lrm"]
      },
      "application/vnd.ms-office.activex+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ms-officetheme": {
        source: "iana",
        extensions: ["thmx"]
      },
      "application/vnd.ms-opentype": {
        source: "apache",
        compressible: true
      },
      "application/vnd.ms-outlook": {
        compressible: false,
        extensions: ["msg"]
      },
      "application/vnd.ms-package.obfuscated-opentype": {
        source: "apache"
      },
      "application/vnd.ms-pki.seccat": {
        source: "apache",
        extensions: ["cat"]
      },
      "application/vnd.ms-pki.stl": {
        source: "apache",
        extensions: ["stl"]
      },
      "application/vnd.ms-playready.initiator+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ms-powerpoint": {
        source: "iana",
        compressible: false,
        extensions: ["ppt", "pps", "pot"]
      },
      "application/vnd.ms-powerpoint.addin.macroenabled.12": {
        source: "iana",
        extensions: ["ppam"]
      },
      "application/vnd.ms-powerpoint.presentation.macroenabled.12": {
        source: "iana",
        extensions: ["pptm"]
      },
      "application/vnd.ms-powerpoint.slide.macroenabled.12": {
        source: "iana",
        extensions: ["sldm"]
      },
      "application/vnd.ms-powerpoint.slideshow.macroenabled.12": {
        source: "iana",
        extensions: ["ppsm"]
      },
      "application/vnd.ms-powerpoint.template.macroenabled.12": {
        source: "iana",
        extensions: ["potm"]
      },
      "application/vnd.ms-printdevicecapabilities+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ms-printing.printticket+xml": {
        source: "apache",
        compressible: true
      },
      "application/vnd.ms-printschematicket+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ms-project": {
        source: "iana",
        extensions: ["mpp", "mpt"]
      },
      "application/vnd.ms-tnef": {
        source: "iana"
      },
      "application/vnd.ms-windows.devicepairing": {
        source: "iana"
      },
      "application/vnd.ms-windows.nwprinting.oob": {
        source: "iana"
      },
      "application/vnd.ms-windows.printerpairing": {
        source: "iana"
      },
      "application/vnd.ms-windows.wsd.oob": {
        source: "iana"
      },
      "application/vnd.ms-wmdrm.lic-chlg-req": {
        source: "iana"
      },
      "application/vnd.ms-wmdrm.lic-resp": {
        source: "iana"
      },
      "application/vnd.ms-wmdrm.meter-chlg-req": {
        source: "iana"
      },
      "application/vnd.ms-wmdrm.meter-resp": {
        source: "iana"
      },
      "application/vnd.ms-word.document.macroenabled.12": {
        source: "iana",
        extensions: ["docm"]
      },
      "application/vnd.ms-word.template.macroenabled.12": {
        source: "iana",
        extensions: ["dotm"]
      },
      "application/vnd.ms-works": {
        source: "iana",
        extensions: ["wps", "wks", "wcm", "wdb"]
      },
      "application/vnd.ms-wpl": {
        source: "iana",
        extensions: ["wpl"]
      },
      "application/vnd.ms-xpsdocument": {
        source: "iana",
        compressible: false,
        extensions: ["xps"]
      },
      "application/vnd.msa-disk-image": {
        source: "iana"
      },
      "application/vnd.mseq": {
        source: "iana",
        extensions: ["mseq"]
      },
      "application/vnd.msign": {
        source: "iana"
      },
      "application/vnd.multiad.creator": {
        source: "iana"
      },
      "application/vnd.multiad.creator.cif": {
        source: "iana"
      },
      "application/vnd.music-niff": {
        source: "iana"
      },
      "application/vnd.musician": {
        source: "iana",
        extensions: ["mus"]
      },
      "application/vnd.muvee.style": {
        source: "iana",
        extensions: ["msty"]
      },
      "application/vnd.mynfc": {
        source: "iana",
        extensions: ["taglet"]
      },
      "application/vnd.nacamar.ybrid+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.ncd.control": {
        source: "iana"
      },
      "application/vnd.ncd.reference": {
        source: "iana"
      },
      "application/vnd.nearst.inv+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.nebumind.line": {
        source: "iana"
      },
      "application/vnd.nervana": {
        source: "iana"
      },
      "application/vnd.netfpx": {
        source: "iana"
      },
      "application/vnd.neurolanguage.nlu": {
        source: "iana",
        extensions: ["nlu"]
      },
      "application/vnd.nimn": {
        source: "iana"
      },
      "application/vnd.nintendo.nitro.rom": {
        source: "iana"
      },
      "application/vnd.nintendo.snes.rom": {
        source: "iana"
      },
      "application/vnd.nitf": {
        source: "iana",
        extensions: ["ntf", "nitf"]
      },
      "application/vnd.noblenet-directory": {
        source: "iana",
        extensions: ["nnd"]
      },
      "application/vnd.noblenet-sealer": {
        source: "iana",
        extensions: ["nns"]
      },
      "application/vnd.noblenet-web": {
        source: "iana",
        extensions: ["nnw"]
      },
      "application/vnd.nokia.catalogs": {
        source: "iana"
      },
      "application/vnd.nokia.conml+wbxml": {
        source: "iana"
      },
      "application/vnd.nokia.conml+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.nokia.iptv.config+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.nokia.isds-radio-presets": {
        source: "iana"
      },
      "application/vnd.nokia.landmark+wbxml": {
        source: "iana"
      },
      "application/vnd.nokia.landmark+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.nokia.landmarkcollection+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.nokia.n-gage.ac+xml": {
        source: "iana",
        compressible: true,
        extensions: ["ac"]
      },
      "application/vnd.nokia.n-gage.data": {
        source: "iana",
        extensions: ["ngdat"]
      },
      "application/vnd.nokia.n-gage.symbian.install": {
        source: "iana",
        extensions: ["n-gage"]
      },
      "application/vnd.nokia.ncd": {
        source: "iana"
      },
      "application/vnd.nokia.pcd+wbxml": {
        source: "iana"
      },
      "application/vnd.nokia.pcd+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.nokia.radio-preset": {
        source: "iana",
        extensions: ["rpst"]
      },
      "application/vnd.nokia.radio-presets": {
        source: "iana",
        extensions: ["rpss"]
      },
      "application/vnd.novadigm.edm": {
        source: "iana",
        extensions: ["edm"]
      },
      "application/vnd.novadigm.edx": {
        source: "iana",
        extensions: ["edx"]
      },
      "application/vnd.novadigm.ext": {
        source: "iana",
        extensions: ["ext"]
      },
      "application/vnd.ntt-local.content-share": {
        source: "iana"
      },
      "application/vnd.ntt-local.file-transfer": {
        source: "iana"
      },
      "application/vnd.ntt-local.ogw_remote-access": {
        source: "iana"
      },
      "application/vnd.ntt-local.sip-ta_remote": {
        source: "iana"
      },
      "application/vnd.ntt-local.sip-ta_tcp_stream": {
        source: "iana"
      },
      "application/vnd.oasis.opendocument.chart": {
        source: "iana",
        extensions: ["odc"]
      },
      "application/vnd.oasis.opendocument.chart-template": {
        source: "iana",
        extensions: ["otc"]
      },
      "application/vnd.oasis.opendocument.database": {
        source: "iana",
        extensions: ["odb"]
      },
      "application/vnd.oasis.opendocument.formula": {
        source: "iana",
        extensions: ["odf"]
      },
      "application/vnd.oasis.opendocument.formula-template": {
        source: "iana",
        extensions: ["odft"]
      },
      "application/vnd.oasis.opendocument.graphics": {
        source: "iana",
        compressible: false,
        extensions: ["odg"]
      },
      "application/vnd.oasis.opendocument.graphics-template": {
        source: "iana",
        extensions: ["otg"]
      },
      "application/vnd.oasis.opendocument.image": {
        source: "iana",
        extensions: ["odi"]
      },
      "application/vnd.oasis.opendocument.image-template": {
        source: "iana",
        extensions: ["oti"]
      },
      "application/vnd.oasis.opendocument.presentation": {
        source: "iana",
        compressible: false,
        extensions: ["odp"]
      },
      "application/vnd.oasis.opendocument.presentation-template": {
        source: "iana",
        extensions: ["otp"]
      },
      "application/vnd.oasis.opendocument.spreadsheet": {
        source: "iana",
        compressible: false,
        extensions: ["ods"]
      },
      "application/vnd.oasis.opendocument.spreadsheet-template": {
        source: "iana",
        extensions: ["ots"]
      },
      "application/vnd.oasis.opendocument.text": {
        source: "iana",
        compressible: false,
        extensions: ["odt"]
      },
      "application/vnd.oasis.opendocument.text-master": {
        source: "iana",
        extensions: ["odm"]
      },
      "application/vnd.oasis.opendocument.text-template": {
        source: "iana",
        extensions: ["ott"]
      },
      "application/vnd.oasis.opendocument.text-web": {
        source: "iana",
        extensions: ["oth"]
      },
      "application/vnd.obn": {
        source: "iana"
      },
      "application/vnd.ocf+cbor": {
        source: "iana"
      },
      "application/vnd.oci.image.manifest.v1+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oftn.l10n+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.contentaccessdownload+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.contentaccessstreaming+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.cspg-hexbinary": {
        source: "iana"
      },
      "application/vnd.oipf.dae.svg+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.dae.xhtml+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.mippvcontrolmessage+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.pae.gem": {
        source: "iana"
      },
      "application/vnd.oipf.spdiscovery+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.spdlist+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.ueprofile+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oipf.userprofile+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.olpc-sugar": {
        source: "iana",
        extensions: ["xo"]
      },
      "application/vnd.oma-scws-config": {
        source: "iana"
      },
      "application/vnd.oma-scws-http-request": {
        source: "iana"
      },
      "application/vnd.oma-scws-http-response": {
        source: "iana"
      },
      "application/vnd.oma.bcast.associated-procedure-parameter+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.bcast.drm-trigger+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.bcast.imd+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.bcast.ltkm": {
        source: "iana"
      },
      "application/vnd.oma.bcast.notification+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.bcast.provisioningtrigger": {
        source: "iana"
      },
      "application/vnd.oma.bcast.sgboot": {
        source: "iana"
      },
      "application/vnd.oma.bcast.sgdd+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.bcast.sgdu": {
        source: "iana"
      },
      "application/vnd.oma.bcast.simple-symbol-container": {
        source: "iana"
      },
      "application/vnd.oma.bcast.smartcard-trigger+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.bcast.sprov+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.bcast.stkm": {
        source: "iana"
      },
      "application/vnd.oma.cab-address-book+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.cab-feature-handler+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.cab-pcc+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.cab-subs-invite+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.cab-user-prefs+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.dcd": {
        source: "iana"
      },
      "application/vnd.oma.dcdc": {
        source: "iana"
      },
      "application/vnd.oma.dd2+xml": {
        source: "iana",
        compressible: true,
        extensions: ["dd2"]
      },
      "application/vnd.oma.drm.risd+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.group-usage-list+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.lwm2m+cbor": {
        source: "iana"
      },
      "application/vnd.oma.lwm2m+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.lwm2m+tlv": {
        source: "iana"
      },
      "application/vnd.oma.pal+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.poc.detailed-progress-report+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.poc.final-report+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.poc.groups+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.poc.invocation-descriptor+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.poc.optimized-progress-report+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.push": {
        source: "iana"
      },
      "application/vnd.oma.scidm.messages+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oma.xcap-directory+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.omads-email+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/vnd.omads-file+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/vnd.omads-folder+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/vnd.omaloc-supl-init": {
        source: "iana"
      },
      "application/vnd.onepager": {
        source: "iana"
      },
      "application/vnd.onepagertamp": {
        source: "iana"
      },
      "application/vnd.onepagertamx": {
        source: "iana"
      },
      "application/vnd.onepagertat": {
        source: "iana"
      },
      "application/vnd.onepagertatp": {
        source: "iana"
      },
      "application/vnd.onepagertatx": {
        source: "iana"
      },
      "application/vnd.openblox.game+xml": {
        source: "iana",
        compressible: true,
        extensions: ["obgx"]
      },
      "application/vnd.openblox.game-binary": {
        source: "iana"
      },
      "application/vnd.openeye.oeb": {
        source: "iana"
      },
      "application/vnd.openofficeorg.extension": {
        source: "apache",
        extensions: ["oxt"]
      },
      "application/vnd.openstreetmap.data+xml": {
        source: "iana",
        compressible: true,
        extensions: ["osm"]
      },
      "application/vnd.opentimestamps.ots": {
        source: "iana"
      },
      "application/vnd.openxmlformats-officedocument.custom-properties+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.customxmlproperties+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.drawing+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.drawingml.chart+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.drawingml.diagramcolors+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.drawingml.diagramdata+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.drawingml.diagramlayout+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.drawingml.diagramstyle+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.extended-properties+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.commentauthors+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.comments+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.handoutmaster+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.notesmaster+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.notesslide+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.presentation": {
        source: "iana",
        compressible: false,
        extensions: ["pptx"]
      },
      "application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.presprops+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.slide": {
        source: "iana",
        extensions: ["sldx"]
      },
      "application/vnd.openxmlformats-officedocument.presentationml.slide+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.slidelayout+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.slidemaster+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.slideshow": {
        source: "iana",
        extensions: ["ppsx"]
      },
      "application/vnd.openxmlformats-officedocument.presentationml.slideshow.main+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.slideupdateinfo+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.tablestyles+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.tags+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.template": {
        source: "iana",
        extensions: ["potx"]
      },
      "application/vnd.openxmlformats-officedocument.presentationml.template.main+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.presentationml.viewprops+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.calcchain+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.externallink+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcachedefinition+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcacherecords+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.pivottable+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.querytable+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionheaders+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionlog+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedstrings+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
        source: "iana",
        compressible: false,
        extensions: ["xlsx"]
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetmetadata+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.tablesinglecells+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.template": {
        source: "iana",
        extensions: ["xltx"]
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.usernames+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.volatiledependencies+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.theme+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.themeoverride+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.vmldrawing": {
        source: "iana"
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
        source: "iana",
        compressible: false,
        extensions: ["docx"]
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document.glossary+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.fonttable+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.template": {
        source: "iana",
        extensions: ["dotx"]
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.template.main+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-officedocument.wordprocessingml.websettings+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-package.core-properties+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-package.digital-signature-xmlsignature+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.openxmlformats-package.relationships+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oracle.resource+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.orange.indata": {
        source: "iana"
      },
      "application/vnd.osa.netdeploy": {
        source: "iana"
      },
      "application/vnd.osgeo.mapguide.package": {
        source: "iana",
        extensions: ["mgp"]
      },
      "application/vnd.osgi.bundle": {
        source: "iana"
      },
      "application/vnd.osgi.dp": {
        source: "iana",
        extensions: ["dp"]
      },
      "application/vnd.osgi.subsystem": {
        source: "iana",
        extensions: ["esa"]
      },
      "application/vnd.otps.ct-kip+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.oxli.countgraph": {
        source: "iana"
      },
      "application/vnd.pagerduty+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.palm": {
        source: "iana",
        extensions: ["pdb", "pqa", "oprc"]
      },
      "application/vnd.panoply": {
        source: "iana"
      },
      "application/vnd.paos.xml": {
        source: "iana"
      },
      "application/vnd.patentdive": {
        source: "iana"
      },
      "application/vnd.patientecommsdoc": {
        source: "iana"
      },
      "application/vnd.pawaafile": {
        source: "iana",
        extensions: ["paw"]
      },
      "application/vnd.pcos": {
        source: "iana"
      },
      "application/vnd.pg.format": {
        source: "iana",
        extensions: ["str"]
      },
      "application/vnd.pg.osasli": {
        source: "iana",
        extensions: ["ei6"]
      },
      "application/vnd.piaccess.application-licence": {
        source: "iana"
      },
      "application/vnd.picsel": {
        source: "iana",
        extensions: ["efif"]
      },
      "application/vnd.pmi.widget": {
        source: "iana",
        extensions: ["wg"]
      },
      "application/vnd.poc.group-advertisement+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.pocketlearn": {
        source: "iana",
        extensions: ["plf"]
      },
      "application/vnd.powerbuilder6": {
        source: "iana",
        extensions: ["pbd"]
      },
      "application/vnd.powerbuilder6-s": {
        source: "iana"
      },
      "application/vnd.powerbuilder7": {
        source: "iana"
      },
      "application/vnd.powerbuilder7-s": {
        source: "iana"
      },
      "application/vnd.powerbuilder75": {
        source: "iana"
      },
      "application/vnd.powerbuilder75-s": {
        source: "iana"
      },
      "application/vnd.preminet": {
        source: "iana"
      },
      "application/vnd.previewsystems.box": {
        source: "iana",
        extensions: ["box"]
      },
      "application/vnd.proteus.magazine": {
        source: "iana",
        extensions: ["mgz"]
      },
      "application/vnd.psfs": {
        source: "iana"
      },
      "application/vnd.publishare-delta-tree": {
        source: "iana",
        extensions: ["qps"]
      },
      "application/vnd.pvi.ptid1": {
        source: "iana",
        extensions: ["ptid"]
      },
      "application/vnd.pwg-multiplexed": {
        source: "iana"
      },
      "application/vnd.pwg-xhtml-print+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.qualcomm.brew-app-res": {
        source: "iana"
      },
      "application/vnd.quarantainenet": {
        source: "iana"
      },
      "application/vnd.quark.quarkxpress": {
        source: "iana",
        extensions: ["qxd", "qxt", "qwd", "qwt", "qxl", "qxb"]
      },
      "application/vnd.quobject-quoxdocument": {
        source: "iana"
      },
      "application/vnd.radisys.moml+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-audit+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-audit-conf+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-audit-conn+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-audit-dialog+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-audit-stream+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-conf+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-dialog+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-dialog-base+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-dialog-fax-detect+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-dialog-fax-sendrecv+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-dialog-group+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-dialog-speech+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.radisys.msml-dialog-transform+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.rainstor.data": {
        source: "iana"
      },
      "application/vnd.rapid": {
        source: "iana"
      },
      "application/vnd.rar": {
        source: "iana",
        extensions: ["rar"]
      },
      "application/vnd.realvnc.bed": {
        source: "iana",
        extensions: ["bed"]
      },
      "application/vnd.recordare.musicxml": {
        source: "iana",
        extensions: ["mxl"]
      },
      "application/vnd.recordare.musicxml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["musicxml"]
      },
      "application/vnd.renlearn.rlprint": {
        source: "iana"
      },
      "application/vnd.resilient.logic": {
        source: "iana"
      },
      "application/vnd.restful+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.rig.cryptonote": {
        source: "iana",
        extensions: ["cryptonote"]
      },
      "application/vnd.rim.cod": {
        source: "apache",
        extensions: ["cod"]
      },
      "application/vnd.rn-realmedia": {
        source: "apache",
        extensions: ["rm"]
      },
      "application/vnd.rn-realmedia-vbr": {
        source: "apache",
        extensions: ["rmvb"]
      },
      "application/vnd.route66.link66+xml": {
        source: "iana",
        compressible: true,
        extensions: ["link66"]
      },
      "application/vnd.rs-274x": {
        source: "iana"
      },
      "application/vnd.ruckus.download": {
        source: "iana"
      },
      "application/vnd.s3sms": {
        source: "iana"
      },
      "application/vnd.sailingtracker.track": {
        source: "iana",
        extensions: ["st"]
      },
      "application/vnd.sar": {
        source: "iana"
      },
      "application/vnd.sbm.cid": {
        source: "iana"
      },
      "application/vnd.sbm.mid2": {
        source: "iana"
      },
      "application/vnd.scribus": {
        source: "iana"
      },
      "application/vnd.sealed.3df": {
        source: "iana"
      },
      "application/vnd.sealed.csf": {
        source: "iana"
      },
      "application/vnd.sealed.doc": {
        source: "iana"
      },
      "application/vnd.sealed.eml": {
        source: "iana"
      },
      "application/vnd.sealed.mht": {
        source: "iana"
      },
      "application/vnd.sealed.net": {
        source: "iana"
      },
      "application/vnd.sealed.ppt": {
        source: "iana"
      },
      "application/vnd.sealed.tiff": {
        source: "iana"
      },
      "application/vnd.sealed.xls": {
        source: "iana"
      },
      "application/vnd.sealedmedia.softseal.html": {
        source: "iana"
      },
      "application/vnd.sealedmedia.softseal.pdf": {
        source: "iana"
      },
      "application/vnd.seemail": {
        source: "iana",
        extensions: ["see"]
      },
      "application/vnd.seis+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.sema": {
        source: "iana",
        extensions: ["sema"]
      },
      "application/vnd.semd": {
        source: "iana",
        extensions: ["semd"]
      },
      "application/vnd.semf": {
        source: "iana",
        extensions: ["semf"]
      },
      "application/vnd.shade-save-file": {
        source: "iana"
      },
      "application/vnd.shana.informed.formdata": {
        source: "iana",
        extensions: ["ifm"]
      },
      "application/vnd.shana.informed.formtemplate": {
        source: "iana",
        extensions: ["itp"]
      },
      "application/vnd.shana.informed.interchange": {
        source: "iana",
        extensions: ["iif"]
      },
      "application/vnd.shana.informed.package": {
        source: "iana",
        extensions: ["ipk"]
      },
      "application/vnd.shootproof+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.shopkick+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.shp": {
        source: "iana"
      },
      "application/vnd.shx": {
        source: "iana"
      },
      "application/vnd.sigrok.session": {
        source: "iana"
      },
      "application/vnd.simtech-mindmapper": {
        source: "iana",
        extensions: ["twd", "twds"]
      },
      "application/vnd.siren+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.smaf": {
        source: "iana",
        extensions: ["mmf"]
      },
      "application/vnd.smart.notebook": {
        source: "iana"
      },
      "application/vnd.smart.teacher": {
        source: "iana",
        extensions: ["teacher"]
      },
      "application/vnd.snesdev-page-table": {
        source: "iana"
      },
      "application/vnd.software602.filler.form+xml": {
        source: "iana",
        compressible: true,
        extensions: ["fo"]
      },
      "application/vnd.software602.filler.form-xml-zip": {
        source: "iana"
      },
      "application/vnd.solent.sdkm+xml": {
        source: "iana",
        compressible: true,
        extensions: ["sdkm", "sdkd"]
      },
      "application/vnd.spotfire.dxp": {
        source: "iana",
        extensions: ["dxp"]
      },
      "application/vnd.spotfire.sfs": {
        source: "iana",
        extensions: ["sfs"]
      },
      "application/vnd.sqlite3": {
        source: "iana"
      },
      "application/vnd.sss-cod": {
        source: "iana"
      },
      "application/vnd.sss-dtf": {
        source: "iana"
      },
      "application/vnd.sss-ntf": {
        source: "iana"
      },
      "application/vnd.stardivision.calc": {
        source: "apache",
        extensions: ["sdc"]
      },
      "application/vnd.stardivision.draw": {
        source: "apache",
        extensions: ["sda"]
      },
      "application/vnd.stardivision.impress": {
        source: "apache",
        extensions: ["sdd"]
      },
      "application/vnd.stardivision.math": {
        source: "apache",
        extensions: ["smf"]
      },
      "application/vnd.stardivision.writer": {
        source: "apache",
        extensions: ["sdw", "vor"]
      },
      "application/vnd.stardivision.writer-global": {
        source: "apache",
        extensions: ["sgl"]
      },
      "application/vnd.stepmania.package": {
        source: "iana",
        extensions: ["smzip"]
      },
      "application/vnd.stepmania.stepchart": {
        source: "iana",
        extensions: ["sm"]
      },
      "application/vnd.street-stream": {
        source: "iana"
      },
      "application/vnd.sun.wadl+xml": {
        source: "iana",
        compressible: true,
        extensions: ["wadl"]
      },
      "application/vnd.sun.xml.calc": {
        source: "apache",
        extensions: ["sxc"]
      },
      "application/vnd.sun.xml.calc.template": {
        source: "apache",
        extensions: ["stc"]
      },
      "application/vnd.sun.xml.draw": {
        source: "apache",
        extensions: ["sxd"]
      },
      "application/vnd.sun.xml.draw.template": {
        source: "apache",
        extensions: ["std"]
      },
      "application/vnd.sun.xml.impress": {
        source: "apache",
        extensions: ["sxi"]
      },
      "application/vnd.sun.xml.impress.template": {
        source: "apache",
        extensions: ["sti"]
      },
      "application/vnd.sun.xml.math": {
        source: "apache",
        extensions: ["sxm"]
      },
      "application/vnd.sun.xml.writer": {
        source: "apache",
        extensions: ["sxw"]
      },
      "application/vnd.sun.xml.writer.global": {
        source: "apache",
        extensions: ["sxg"]
      },
      "application/vnd.sun.xml.writer.template": {
        source: "apache",
        extensions: ["stw"]
      },
      "application/vnd.sus-calendar": {
        source: "iana",
        extensions: ["sus", "susp"]
      },
      "application/vnd.svd": {
        source: "iana",
        extensions: ["svd"]
      },
      "application/vnd.swiftview-ics": {
        source: "iana"
      },
      "application/vnd.sycle+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.syft+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.symbian.install": {
        source: "apache",
        extensions: ["sis", "sisx"]
      },
      "application/vnd.syncml+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["xsm"]
      },
      "application/vnd.syncml.dm+wbxml": {
        source: "iana",
        charset: "UTF-8",
        extensions: ["bdm"]
      },
      "application/vnd.syncml.dm+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["xdm"]
      },
      "application/vnd.syncml.dm.notification": {
        source: "iana"
      },
      "application/vnd.syncml.dmddf+wbxml": {
        source: "iana"
      },
      "application/vnd.syncml.dmddf+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["ddf"]
      },
      "application/vnd.syncml.dmtnds+wbxml": {
        source: "iana"
      },
      "application/vnd.syncml.dmtnds+xml": {
        source: "iana",
        charset: "UTF-8",
        compressible: true
      },
      "application/vnd.syncml.ds.notification": {
        source: "iana"
      },
      "application/vnd.tableschema+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.tao.intent-module-archive": {
        source: "iana",
        extensions: ["tao"]
      },
      "application/vnd.tcpdump.pcap": {
        source: "iana",
        extensions: ["pcap", "cap", "dmp"]
      },
      "application/vnd.think-cell.ppttc+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.tmd.mediaflex.api+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.tml": {
        source: "iana"
      },
      "application/vnd.tmobile-livetv": {
        source: "iana",
        extensions: ["tmo"]
      },
      "application/vnd.tri.onesource": {
        source: "iana"
      },
      "application/vnd.trid.tpt": {
        source: "iana",
        extensions: ["tpt"]
      },
      "application/vnd.triscape.mxs": {
        source: "iana",
        extensions: ["mxs"]
      },
      "application/vnd.trueapp": {
        source: "iana",
        extensions: ["tra"]
      },
      "application/vnd.truedoc": {
        source: "iana"
      },
      "application/vnd.ubisoft.webplayer": {
        source: "iana"
      },
      "application/vnd.ufdl": {
        source: "iana",
        extensions: ["ufd", "ufdl"]
      },
      "application/vnd.uiq.theme": {
        source: "iana",
        extensions: ["utz"]
      },
      "application/vnd.umajin": {
        source: "iana",
        extensions: ["umj"]
      },
      "application/vnd.unity": {
        source: "iana",
        extensions: ["unityweb"]
      },
      "application/vnd.uoml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["uoml"]
      },
      "application/vnd.uplanet.alert": {
        source: "iana"
      },
      "application/vnd.uplanet.alert-wbxml": {
        source: "iana"
      },
      "application/vnd.uplanet.bearer-choice": {
        source: "iana"
      },
      "application/vnd.uplanet.bearer-choice-wbxml": {
        source: "iana"
      },
      "application/vnd.uplanet.cacheop": {
        source: "iana"
      },
      "application/vnd.uplanet.cacheop-wbxml": {
        source: "iana"
      },
      "application/vnd.uplanet.channel": {
        source: "iana"
      },
      "application/vnd.uplanet.channel-wbxml": {
        source: "iana"
      },
      "application/vnd.uplanet.list": {
        source: "iana"
      },
      "application/vnd.uplanet.list-wbxml": {
        source: "iana"
      },
      "application/vnd.uplanet.listcmd": {
        source: "iana"
      },
      "application/vnd.uplanet.listcmd-wbxml": {
        source: "iana"
      },
      "application/vnd.uplanet.signal": {
        source: "iana"
      },
      "application/vnd.uri-map": {
        source: "iana"
      },
      "application/vnd.valve.source.material": {
        source: "iana"
      },
      "application/vnd.vcx": {
        source: "iana",
        extensions: ["vcx"]
      },
      "application/vnd.vd-study": {
        source: "iana"
      },
      "application/vnd.vectorworks": {
        source: "iana"
      },
      "application/vnd.vel+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.verimatrix.vcas": {
        source: "iana"
      },
      "application/vnd.veritone.aion+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.veryant.thin": {
        source: "iana"
      },
      "application/vnd.ves.encrypted": {
        source: "iana"
      },
      "application/vnd.vidsoft.vidconference": {
        source: "iana"
      },
      "application/vnd.visio": {
        source: "iana",
        extensions: ["vsd", "vst", "vss", "vsw"]
      },
      "application/vnd.visionary": {
        source: "iana",
        extensions: ["vis"]
      },
      "application/vnd.vividence.scriptfile": {
        source: "iana"
      },
      "application/vnd.vsf": {
        source: "iana",
        extensions: ["vsf"]
      },
      "application/vnd.wap.sic": {
        source: "iana"
      },
      "application/vnd.wap.slc": {
        source: "iana"
      },
      "application/vnd.wap.wbxml": {
        source: "iana",
        charset: "UTF-8",
        extensions: ["wbxml"]
      },
      "application/vnd.wap.wmlc": {
        source: "iana",
        extensions: ["wmlc"]
      },
      "application/vnd.wap.wmlscriptc": {
        source: "iana",
        extensions: ["wmlsc"]
      },
      "application/vnd.webturbo": {
        source: "iana",
        extensions: ["wtb"]
      },
      "application/vnd.wfa.dpp": {
        source: "iana"
      },
      "application/vnd.wfa.p2p": {
        source: "iana"
      },
      "application/vnd.wfa.wsc": {
        source: "iana"
      },
      "application/vnd.windows.devicepairing": {
        source: "iana"
      },
      "application/vnd.wmc": {
        source: "iana"
      },
      "application/vnd.wmf.bootstrap": {
        source: "iana"
      },
      "application/vnd.wolfram.mathematica": {
        source: "iana"
      },
      "application/vnd.wolfram.mathematica.package": {
        source: "iana"
      },
      "application/vnd.wolfram.player": {
        source: "iana",
        extensions: ["nbp"]
      },
      "application/vnd.wordperfect": {
        source: "iana",
        extensions: ["wpd"]
      },
      "application/vnd.wqd": {
        source: "iana",
        extensions: ["wqd"]
      },
      "application/vnd.wrq-hp3000-labelled": {
        source: "iana"
      },
      "application/vnd.wt.stf": {
        source: "iana",
        extensions: ["stf"]
      },
      "application/vnd.wv.csp+wbxml": {
        source: "iana"
      },
      "application/vnd.wv.csp+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.wv.ssp+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.xacml+json": {
        source: "iana",
        compressible: true
      },
      "application/vnd.xara": {
        source: "iana",
        extensions: ["xar"]
      },
      "application/vnd.xfdl": {
        source: "iana",
        extensions: ["xfdl"]
      },
      "application/vnd.xfdl.webform": {
        source: "iana"
      },
      "application/vnd.xmi+xml": {
        source: "iana",
        compressible: true
      },
      "application/vnd.xmpie.cpkg": {
        source: "iana"
      },
      "application/vnd.xmpie.dpkg": {
        source: "iana"
      },
      "application/vnd.xmpie.plan": {
        source: "iana"
      },
      "application/vnd.xmpie.ppkg": {
        source: "iana"
      },
      "application/vnd.xmpie.xlim": {
        source: "iana"
      },
      "application/vnd.yamaha.hv-dic": {
        source: "iana",
        extensions: ["hvd"]
      },
      "application/vnd.yamaha.hv-script": {
        source: "iana",
        extensions: ["hvs"]
      },
      "application/vnd.yamaha.hv-voice": {
        source: "iana",
        extensions: ["hvp"]
      },
      "application/vnd.yamaha.openscoreformat": {
        source: "iana",
        extensions: ["osf"]
      },
      "application/vnd.yamaha.openscoreformat.osfpvg+xml": {
        source: "iana",
        compressible: true,
        extensions: ["osfpvg"]
      },
      "application/vnd.yamaha.remote-setup": {
        source: "iana"
      },
      "application/vnd.yamaha.smaf-audio": {
        source: "iana",
        extensions: ["saf"]
      },
      "application/vnd.yamaha.smaf-phrase": {
        source: "iana",
        extensions: ["spf"]
      },
      "application/vnd.yamaha.through-ngn": {
        source: "iana"
      },
      "application/vnd.yamaha.tunnel-udpencap": {
        source: "iana"
      },
      "application/vnd.yaoweme": {
        source: "iana"
      },
      "application/vnd.yellowriver-custom-menu": {
        source: "iana",
        extensions: ["cmp"]
      },
      "application/vnd.youtube.yt": {
        source: "iana"
      },
      "application/vnd.zul": {
        source: "iana",
        extensions: ["zir", "zirz"]
      },
      "application/vnd.zzazz.deck+xml": {
        source: "iana",
        compressible: true,
        extensions: ["zaz"]
      },
      "application/voicexml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["vxml"]
      },
      "application/voucher-cms+json": {
        source: "iana",
        compressible: true
      },
      "application/vq-rtcpxr": {
        source: "iana"
      },
      "application/wasm": {
        source: "iana",
        compressible: true,
        extensions: ["wasm"]
      },
      "application/watcherinfo+xml": {
        source: "iana",
        compressible: true,
        extensions: ["wif"]
      },
      "application/webpush-options+json": {
        source: "iana",
        compressible: true
      },
      "application/whoispp-query": {
        source: "iana"
      },
      "application/whoispp-response": {
        source: "iana"
      },
      "application/widget": {
        source: "iana",
        extensions: ["wgt"]
      },
      "application/winhlp": {
        source: "apache",
        extensions: ["hlp"]
      },
      "application/wita": {
        source: "iana"
      },
      "application/wordperfect5.1": {
        source: "iana"
      },
      "application/wsdl+xml": {
        source: "iana",
        compressible: true,
        extensions: ["wsdl"]
      },
      "application/wspolicy+xml": {
        source: "iana",
        compressible: true,
        extensions: ["wspolicy"]
      },
      "application/x-7z-compressed": {
        source: "apache",
        compressible: false,
        extensions: ["7z"]
      },
      "application/x-abiword": {
        source: "apache",
        extensions: ["abw"]
      },
      "application/x-ace-compressed": {
        source: "apache",
        extensions: ["ace"]
      },
      "application/x-amf": {
        source: "apache"
      },
      "application/x-apple-diskimage": {
        source: "apache",
        extensions: ["dmg"]
      },
      "application/x-arj": {
        compressible: false,
        extensions: ["arj"]
      },
      "application/x-authorware-bin": {
        source: "apache",
        extensions: ["aab", "x32", "u32", "vox"]
      },
      "application/x-authorware-map": {
        source: "apache",
        extensions: ["aam"]
      },
      "application/x-authorware-seg": {
        source: "apache",
        extensions: ["aas"]
      },
      "application/x-bcpio": {
        source: "apache",
        extensions: ["bcpio"]
      },
      "application/x-bdoc": {
        compressible: false,
        extensions: ["bdoc"]
      },
      "application/x-bittorrent": {
        source: "apache",
        extensions: ["torrent"]
      },
      "application/x-blorb": {
        source: "apache",
        extensions: ["blb", "blorb"]
      },
      "application/x-bzip": {
        source: "apache",
        compressible: false,
        extensions: ["bz"]
      },
      "application/x-bzip2": {
        source: "apache",
        compressible: false,
        extensions: ["bz2", "boz"]
      },
      "application/x-cbr": {
        source: "apache",
        extensions: ["cbr", "cba", "cbt", "cbz", "cb7"]
      },
      "application/x-cdlink": {
        source: "apache",
        extensions: ["vcd"]
      },
      "application/x-cfs-compressed": {
        source: "apache",
        extensions: ["cfs"]
      },
      "application/x-chat": {
        source: "apache",
        extensions: ["chat"]
      },
      "application/x-chess-pgn": {
        source: "apache",
        extensions: ["pgn"]
      },
      "application/x-chrome-extension": {
        extensions: ["crx"]
      },
      "application/x-cocoa": {
        source: "nginx",
        extensions: ["cco"]
      },
      "application/x-compress": {
        source: "apache"
      },
      "application/x-conference": {
        source: "apache",
        extensions: ["nsc"]
      },
      "application/x-cpio": {
        source: "apache",
        extensions: ["cpio"]
      },
      "application/x-csh": {
        source: "apache",
        extensions: ["csh"]
      },
      "application/x-deb": {
        compressible: false
      },
      "application/x-debian-package": {
        source: "apache",
        extensions: ["deb", "udeb"]
      },
      "application/x-dgc-compressed": {
        source: "apache",
        extensions: ["dgc"]
      },
      "application/x-director": {
        source: "apache",
        extensions: ["dir", "dcr", "dxr", "cst", "cct", "cxt", "w3d", "fgd", "swa"]
      },
      "application/x-doom": {
        source: "apache",
        extensions: ["wad"]
      },
      "application/x-dtbncx+xml": {
        source: "apache",
        compressible: true,
        extensions: ["ncx"]
      },
      "application/x-dtbook+xml": {
        source: "apache",
        compressible: true,
        extensions: ["dtb"]
      },
      "application/x-dtbresource+xml": {
        source: "apache",
        compressible: true,
        extensions: ["res"]
      },
      "application/x-dvi": {
        source: "apache",
        compressible: false,
        extensions: ["dvi"]
      },
      "application/x-envoy": {
        source: "apache",
        extensions: ["evy"]
      },
      "application/x-eva": {
        source: "apache",
        extensions: ["eva"]
      },
      "application/x-font-bdf": {
        source: "apache",
        extensions: ["bdf"]
      },
      "application/x-font-dos": {
        source: "apache"
      },
      "application/x-font-framemaker": {
        source: "apache"
      },
      "application/x-font-ghostscript": {
        source: "apache",
        extensions: ["gsf"]
      },
      "application/x-font-libgrx": {
        source: "apache"
      },
      "application/x-font-linux-psf": {
        source: "apache",
        extensions: ["psf"]
      },
      "application/x-font-pcf": {
        source: "apache",
        extensions: ["pcf"]
      },
      "application/x-font-snf": {
        source: "apache",
        extensions: ["snf"]
      },
      "application/x-font-speedo": {
        source: "apache"
      },
      "application/x-font-sunos-news": {
        source: "apache"
      },
      "application/x-font-type1": {
        source: "apache",
        extensions: ["pfa", "pfb", "pfm", "afm"]
      },
      "application/x-font-vfont": {
        source: "apache"
      },
      "application/x-freearc": {
        source: "apache",
        extensions: ["arc"]
      },
      "application/x-futuresplash": {
        source: "apache",
        extensions: ["spl"]
      },
      "application/x-gca-compressed": {
        source: "apache",
        extensions: ["gca"]
      },
      "application/x-glulx": {
        source: "apache",
        extensions: ["ulx"]
      },
      "application/x-gnumeric": {
        source: "apache",
        extensions: ["gnumeric"]
      },
      "application/x-gramps-xml": {
        source: "apache",
        extensions: ["gramps"]
      },
      "application/x-gtar": {
        source: "apache",
        extensions: ["gtar"]
      },
      "application/x-gzip": {
        source: "apache"
      },
      "application/x-hdf": {
        source: "apache",
        extensions: ["hdf"]
      },
      "application/x-httpd-php": {
        compressible: true,
        extensions: ["php"]
      },
      "application/x-install-instructions": {
        source: "apache",
        extensions: ["install"]
      },
      "application/x-iso9660-image": {
        source: "apache",
        extensions: ["iso"]
      },
      "application/x-iwork-keynote-sffkey": {
        extensions: ["key"]
      },
      "application/x-iwork-numbers-sffnumbers": {
        extensions: ["numbers"]
      },
      "application/x-iwork-pages-sffpages": {
        extensions: ["pages"]
      },
      "application/x-java-archive-diff": {
        source: "nginx",
        extensions: ["jardiff"]
      },
      "application/x-java-jnlp-file": {
        source: "apache",
        compressible: false,
        extensions: ["jnlp"]
      },
      "application/x-javascript": {
        compressible: true
      },
      "application/x-keepass2": {
        extensions: ["kdbx"]
      },
      "application/x-latex": {
        source: "apache",
        compressible: false,
        extensions: ["latex"]
      },
      "application/x-lua-bytecode": {
        extensions: ["luac"]
      },
      "application/x-lzh-compressed": {
        source: "apache",
        extensions: ["lzh", "lha"]
      },
      "application/x-makeself": {
        source: "nginx",
        extensions: ["run"]
      },
      "application/x-mie": {
        source: "apache",
        extensions: ["mie"]
      },
      "application/x-mobipocket-ebook": {
        source: "apache",
        extensions: ["prc", "mobi"]
      },
      "application/x-mpegurl": {
        compressible: false
      },
      "application/x-ms-application": {
        source: "apache",
        extensions: ["application"]
      },
      "application/x-ms-shortcut": {
        source: "apache",
        extensions: ["lnk"]
      },
      "application/x-ms-wmd": {
        source: "apache",
        extensions: ["wmd"]
      },
      "application/x-ms-wmz": {
        source: "apache",
        extensions: ["wmz"]
      },
      "application/x-ms-xbap": {
        source: "apache",
        extensions: ["xbap"]
      },
      "application/x-msaccess": {
        source: "apache",
        extensions: ["mdb"]
      },
      "application/x-msbinder": {
        source: "apache",
        extensions: ["obd"]
      },
      "application/x-mscardfile": {
        source: "apache",
        extensions: ["crd"]
      },
      "application/x-msclip": {
        source: "apache",
        extensions: ["clp"]
      },
      "application/x-msdos-program": {
        extensions: ["exe"]
      },
      "application/x-msdownload": {
        source: "apache",
        extensions: ["exe", "dll", "com", "bat", "msi"]
      },
      "application/x-msmediaview": {
        source: "apache",
        extensions: ["mvb", "m13", "m14"]
      },
      "application/x-msmetafile": {
        source: "apache",
        extensions: ["wmf", "wmz", "emf", "emz"]
      },
      "application/x-msmoney": {
        source: "apache",
        extensions: ["mny"]
      },
      "application/x-mspublisher": {
        source: "apache",
        extensions: ["pub"]
      },
      "application/x-msschedule": {
        source: "apache",
        extensions: ["scd"]
      },
      "application/x-msterminal": {
        source: "apache",
        extensions: ["trm"]
      },
      "application/x-mswrite": {
        source: "apache",
        extensions: ["wri"]
      },
      "application/x-netcdf": {
        source: "apache",
        extensions: ["nc", "cdf"]
      },
      "application/x-ns-proxy-autoconfig": {
        compressible: true,
        extensions: ["pac"]
      },
      "application/x-nzb": {
        source: "apache",
        extensions: ["nzb"]
      },
      "application/x-perl": {
        source: "nginx",
        extensions: ["pl", "pm"]
      },
      "application/x-pilot": {
        source: "nginx",
        extensions: ["prc", "pdb"]
      },
      "application/x-pkcs12": {
        source: "apache",
        compressible: false,
        extensions: ["p12", "pfx"]
      },
      "application/x-pkcs7-certificates": {
        source: "apache",
        extensions: ["p7b", "spc"]
      },
      "application/x-pkcs7-certreqresp": {
        source: "apache",
        extensions: ["p7r"]
      },
      "application/x-pki-message": {
        source: "iana"
      },
      "application/x-rar-compressed": {
        source: "apache",
        compressible: false,
        extensions: ["rar"]
      },
      "application/x-redhat-package-manager": {
        source: "nginx",
        extensions: ["rpm"]
      },
      "application/x-research-info-systems": {
        source: "apache",
        extensions: ["ris"]
      },
      "application/x-sea": {
        source: "nginx",
        extensions: ["sea"]
      },
      "application/x-sh": {
        source: "apache",
        compressible: true,
        extensions: ["sh"]
      },
      "application/x-shar": {
        source: "apache",
        extensions: ["shar"]
      },
      "application/x-shockwave-flash": {
        source: "apache",
        compressible: false,
        extensions: ["swf"]
      },
      "application/x-silverlight-app": {
        source: "apache",
        extensions: ["xap"]
      },
      "application/x-sql": {
        source: "apache",
        extensions: ["sql"]
      },
      "application/x-stuffit": {
        source: "apache",
        compressible: false,
        extensions: ["sit"]
      },
      "application/x-stuffitx": {
        source: "apache",
        extensions: ["sitx"]
      },
      "application/x-subrip": {
        source: "apache",
        extensions: ["srt"]
      },
      "application/x-sv4cpio": {
        source: "apache",
        extensions: ["sv4cpio"]
      },
      "application/x-sv4crc": {
        source: "apache",
        extensions: ["sv4crc"]
      },
      "application/x-t3vm-image": {
        source: "apache",
        extensions: ["t3"]
      },
      "application/x-tads": {
        source: "apache",
        extensions: ["gam"]
      },
      "application/x-tar": {
        source: "apache",
        compressible: true,
        extensions: ["tar"]
      },
      "application/x-tcl": {
        source: "apache",
        extensions: ["tcl", "tk"]
      },
      "application/x-tex": {
        source: "apache",
        extensions: ["tex"]
      },
      "application/x-tex-tfm": {
        source: "apache",
        extensions: ["tfm"]
      },
      "application/x-texinfo": {
        source: "apache",
        extensions: ["texinfo", "texi"]
      },
      "application/x-tgif": {
        source: "apache",
        extensions: ["obj"]
      },
      "application/x-ustar": {
        source: "apache",
        extensions: ["ustar"]
      },
      "application/x-virtualbox-hdd": {
        compressible: true,
        extensions: ["hdd"]
      },
      "application/x-virtualbox-ova": {
        compressible: true,
        extensions: ["ova"]
      },
      "application/x-virtualbox-ovf": {
        compressible: true,
        extensions: ["ovf"]
      },
      "application/x-virtualbox-vbox": {
        compressible: true,
        extensions: ["vbox"]
      },
      "application/x-virtualbox-vbox-extpack": {
        compressible: false,
        extensions: ["vbox-extpack"]
      },
      "application/x-virtualbox-vdi": {
        compressible: true,
        extensions: ["vdi"]
      },
      "application/x-virtualbox-vhd": {
        compressible: true,
        extensions: ["vhd"]
      },
      "application/x-virtualbox-vmdk": {
        compressible: true,
        extensions: ["vmdk"]
      },
      "application/x-wais-source": {
        source: "apache",
        extensions: ["src"]
      },
      "application/x-web-app-manifest+json": {
        compressible: true,
        extensions: ["webapp"]
      },
      "application/x-www-form-urlencoded": {
        source: "iana",
        compressible: true
      },
      "application/x-x509-ca-cert": {
        source: "iana",
        extensions: ["der", "crt", "pem"]
      },
      "application/x-x509-ca-ra-cert": {
        source: "iana"
      },
      "application/x-x509-next-ca-cert": {
        source: "iana"
      },
      "application/x-xfig": {
        source: "apache",
        extensions: ["fig"]
      },
      "application/x-xliff+xml": {
        source: "apache",
        compressible: true,
        extensions: ["xlf"]
      },
      "application/x-xpinstall": {
        source: "apache",
        compressible: false,
        extensions: ["xpi"]
      },
      "application/x-xz": {
        source: "apache",
        extensions: ["xz"]
      },
      "application/x-zmachine": {
        source: "apache",
        extensions: ["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]
      },
      "application/x400-bp": {
        source: "iana"
      },
      "application/xacml+xml": {
        source: "iana",
        compressible: true
      },
      "application/xaml+xml": {
        source: "apache",
        compressible: true,
        extensions: ["xaml"]
      },
      "application/xcap-att+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xav"]
      },
      "application/xcap-caps+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xca"]
      },
      "application/xcap-diff+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xdf"]
      },
      "application/xcap-el+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xel"]
      },
      "application/xcap-error+xml": {
        source: "iana",
        compressible: true
      },
      "application/xcap-ns+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xns"]
      },
      "application/xcon-conference-info+xml": {
        source: "iana",
        compressible: true
      },
      "application/xcon-conference-info-diff+xml": {
        source: "iana",
        compressible: true
      },
      "application/xenc+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xenc"]
      },
      "application/xhtml+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xhtml", "xht"]
      },
      "application/xhtml-voice+xml": {
        source: "apache",
        compressible: true
      },
      "application/xliff+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xlf"]
      },
      "application/xml": {
        source: "iana",
        compressible: true,
        extensions: ["xml", "xsl", "xsd", "rng"]
      },
      "application/xml-dtd": {
        source: "iana",
        compressible: true,
        extensions: ["dtd"]
      },
      "application/xml-external-parsed-entity": {
        source: "iana"
      },
      "application/xml-patch+xml": {
        source: "iana",
        compressible: true
      },
      "application/xmpp+xml": {
        source: "iana",
        compressible: true
      },
      "application/xop+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xop"]
      },
      "application/xproc+xml": {
        source: "apache",
        compressible: true,
        extensions: ["xpl"]
      },
      "application/xslt+xml": {
        source: "iana",
        compressible: true,
        extensions: ["xsl", "xslt"]
      },
      "application/xspf+xml": {
        source: "apache",
        compressible: true,
        extensions: ["xspf"]
      },
      "application/xv+xml": {
        source: "iana",
        compressible: true,
        extensions: ["mxml", "xhvml", "xvml", "xvm"]
      },
      "application/yang": {
        source: "iana",
        extensions: ["yang"]
      },
      "application/yang-data+json": {
        source: "iana",
        compressible: true
      },
      "application/yang-data+xml": {
        source: "iana",
        compressible: true
      },
      "application/yang-patch+json": {
        source: "iana",
        compressible: true
      },
      "application/yang-patch+xml": {
        source: "iana",
        compressible: true
      },
      "application/yin+xml": {
        source: "iana",
        compressible: true,
        extensions: ["yin"]
      },
      "application/zip": {
        source: "iana",
        compressible: false,
        extensions: ["zip"]
      },
      "application/zlib": {
        source: "iana"
      },
      "application/zstd": {
        source: "iana"
      },
      "audio/1d-interleaved-parityfec": {
        source: "iana"
      },
      "audio/32kadpcm": {
        source: "iana"
      },
      "audio/3gpp": {
        source: "iana",
        compressible: false,
        extensions: ["3gpp"]
      },
      "audio/3gpp2": {
        source: "iana"
      },
      "audio/aac": {
        source: "iana"
      },
      "audio/ac3": {
        source: "iana"
      },
      "audio/adpcm": {
        source: "apache",
        extensions: ["adp"]
      },
      "audio/amr": {
        source: "iana",
        extensions: ["amr"]
      },
      "audio/amr-wb": {
        source: "iana"
      },
      "audio/amr-wb+": {
        source: "iana"
      },
      "audio/aptx": {
        source: "iana"
      },
      "audio/asc": {
        source: "iana"
      },
      "audio/atrac-advanced-lossless": {
        source: "iana"
      },
      "audio/atrac-x": {
        source: "iana"
      },
      "audio/atrac3": {
        source: "iana"
      },
      "audio/basic": {
        source: "iana",
        compressible: false,
        extensions: ["au", "snd"]
      },
      "audio/bv16": {
        source: "iana"
      },
      "audio/bv32": {
        source: "iana"
      },
      "audio/clearmode": {
        source: "iana"
      },
      "audio/cn": {
        source: "iana"
      },
      "audio/dat12": {
        source: "iana"
      },
      "audio/dls": {
        source: "iana"
      },
      "audio/dsr-es201108": {
        source: "iana"
      },
      "audio/dsr-es202050": {
        source: "iana"
      },
      "audio/dsr-es202211": {
        source: "iana"
      },
      "audio/dsr-es202212": {
        source: "iana"
      },
      "audio/dv": {
        source: "iana"
      },
      "audio/dvi4": {
        source: "iana"
      },
      "audio/eac3": {
        source: "iana"
      },
      "audio/encaprtp": {
        source: "iana"
      },
      "audio/evrc": {
        source: "iana"
      },
      "audio/evrc-qcp": {
        source: "iana"
      },
      "audio/evrc0": {
        source: "iana"
      },
      "audio/evrc1": {
        source: "iana"
      },
      "audio/evrcb": {
        source: "iana"
      },
      "audio/evrcb0": {
        source: "iana"
      },
      "audio/evrcb1": {
        source: "iana"
      },
      "audio/evrcnw": {
        source: "iana"
      },
      "audio/evrcnw0": {
        source: "iana"
      },
      "audio/evrcnw1": {
        source: "iana"
      },
      "audio/evrcwb": {
        source: "iana"
      },
      "audio/evrcwb0": {
        source: "iana"
      },
      "audio/evrcwb1": {
        source: "iana"
      },
      "audio/evs": {
        source: "iana"
      },
      "audio/flexfec": {
        source: "iana"
      },
      "audio/fwdred": {
        source: "iana"
      },
      "audio/g711-0": {
        source: "iana"
      },
      "audio/g719": {
        source: "iana"
      },
      "audio/g722": {
        source: "iana"
      },
      "audio/g7221": {
        source: "iana"
      },
      "audio/g723": {
        source: "iana"
      },
      "audio/g726-16": {
        source: "iana"
      },
      "audio/g726-24": {
        source: "iana"
      },
      "audio/g726-32": {
        source: "iana"
      },
      "audio/g726-40": {
        source: "iana"
      },
      "audio/g728": {
        source: "iana"
      },
      "audio/g729": {
        source: "iana"
      },
      "audio/g7291": {
        source: "iana"
      },
      "audio/g729d": {
        source: "iana"
      },
      "audio/g729e": {
        source: "iana"
      },
      "audio/gsm": {
        source: "iana"
      },
      "audio/gsm-efr": {
        source: "iana"
      },
      "audio/gsm-hr-08": {
        source: "iana"
      },
      "audio/ilbc": {
        source: "iana"
      },
      "audio/ip-mr_v2.5": {
        source: "iana"
      },
      "audio/isac": {
        source: "apache"
      },
      "audio/l16": {
        source: "iana"
      },
      "audio/l20": {
        source: "iana"
      },
      "audio/l24": {
        source: "iana",
        compressible: false
      },
      "audio/l8": {
        source: "iana"
      },
      "audio/lpc": {
        source: "iana"
      },
      "audio/melp": {
        source: "iana"
      },
      "audio/melp1200": {
        source: "iana"
      },
      "audio/melp2400": {
        source: "iana"
      },
      "audio/melp600": {
        source: "iana"
      },
      "audio/mhas": {
        source: "iana"
      },
      "audio/midi": {
        source: "apache",
        extensions: ["mid", "midi", "kar", "rmi"]
      },
      "audio/mobile-xmf": {
        source: "iana",
        extensions: ["mxmf"]
      },
      "audio/mp3": {
        compressible: false,
        extensions: ["mp3"]
      },
      "audio/mp4": {
        source: "iana",
        compressible: false,
        extensions: ["m4a", "mp4a"]
      },
      "audio/mp4a-latm": {
        source: "iana"
      },
      "audio/mpa": {
        source: "iana"
      },
      "audio/mpa-robust": {
        source: "iana"
      },
      "audio/mpeg": {
        source: "iana",
        compressible: false,
        extensions: ["mpga", "mp2", "mp2a", "mp3", "m2a", "m3a"]
      },
      "audio/mpeg4-generic": {
        source: "iana"
      },
      "audio/musepack": {
        source: "apache"
      },
      "audio/ogg": {
        source: "iana",
        compressible: false,
        extensions: ["oga", "ogg", "spx", "opus"]
      },
      "audio/opus": {
        source: "iana"
      },
      "audio/parityfec": {
        source: "iana"
      },
      "audio/pcma": {
        source: "iana"
      },
      "audio/pcma-wb": {
        source: "iana"
      },
      "audio/pcmu": {
        source: "iana"
      },
      "audio/pcmu-wb": {
        source: "iana"
      },
      "audio/prs.sid": {
        source: "iana"
      },
      "audio/qcelp": {
        source: "iana"
      },
      "audio/raptorfec": {
        source: "iana"
      },
      "audio/red": {
        source: "iana"
      },
      "audio/rtp-enc-aescm128": {
        source: "iana"
      },
      "audio/rtp-midi": {
        source: "iana"
      },
      "audio/rtploopback": {
        source: "iana"
      },
      "audio/rtx": {
        source: "iana"
      },
      "audio/s3m": {
        source: "apache",
        extensions: ["s3m"]
      },
      "audio/scip": {
        source: "iana"
      },
      "audio/silk": {
        source: "apache",
        extensions: ["sil"]
      },
      "audio/smv": {
        source: "iana"
      },
      "audio/smv-qcp": {
        source: "iana"
      },
      "audio/smv0": {
        source: "iana"
      },
      "audio/sofa": {
        source: "iana"
      },
      "audio/sp-midi": {
        source: "iana"
      },
      "audio/speex": {
        source: "iana"
      },
      "audio/t140c": {
        source: "iana"
      },
      "audio/t38": {
        source: "iana"
      },
      "audio/telephone-event": {
        source: "iana"
      },
      "audio/tetra_acelp": {
        source: "iana"
      },
      "audio/tetra_acelp_bb": {
        source: "iana"
      },
      "audio/tone": {
        source: "iana"
      },
      "audio/tsvcis": {
        source: "iana"
      },
      "audio/uemclip": {
        source: "iana"
      },
      "audio/ulpfec": {
        source: "iana"
      },
      "audio/usac": {
        source: "iana"
      },
      "audio/vdvi": {
        source: "iana"
      },
      "audio/vmr-wb": {
        source: "iana"
      },
      "audio/vnd.3gpp.iufp": {
        source: "iana"
      },
      "audio/vnd.4sb": {
        source: "iana"
      },
      "audio/vnd.audiokoz": {
        source: "iana"
      },
      "audio/vnd.celp": {
        source: "iana"
      },
      "audio/vnd.cisco.nse": {
        source: "iana"
      },
      "audio/vnd.cmles.radio-events": {
        source: "iana"
      },
      "audio/vnd.cns.anp1": {
        source: "iana"
      },
      "audio/vnd.cns.inf1": {
        source: "iana"
      },
      "audio/vnd.dece.audio": {
        source: "iana",
        extensions: ["uva", "uvva"]
      },
      "audio/vnd.digital-winds": {
        source: "iana",
        extensions: ["eol"]
      },
      "audio/vnd.dlna.adts": {
        source: "iana"
      },
      "audio/vnd.dolby.heaac.1": {
        source: "iana"
      },
      "audio/vnd.dolby.heaac.2": {
        source: "iana"
      },
      "audio/vnd.dolby.mlp": {
        source: "iana"
      },
      "audio/vnd.dolby.mps": {
        source: "iana"
      },
      "audio/vnd.dolby.pl2": {
        source: "iana"
      },
      "audio/vnd.dolby.pl2x": {
        source: "iana"
      },
      "audio/vnd.dolby.pl2z": {
        source: "iana"
      },
      "audio/vnd.dolby.pulse.1": {
        source: "iana"
      },
      "audio/vnd.dra": {
        source: "iana",
        extensions: ["dra"]
      },
      "audio/vnd.dts": {
        source: "iana",
        extensions: ["dts"]
      },
      "audio/vnd.dts.hd": {
        source: "iana",
        extensions: ["dtshd"]
      },
      "audio/vnd.dts.uhd": {
        source: "iana"
      },
      "audio/vnd.dvb.file": {
        source: "iana"
      },
      "audio/vnd.everad.plj": {
        source: "iana"
      },
      "audio/vnd.hns.audio": {
        source: "iana"
      },
      "audio/vnd.lucent.voice": {
        source: "iana",
        extensions: ["lvp"]
      },
      "audio/vnd.ms-playready.media.pya": {
        source: "iana",
        extensions: ["pya"]
      },
      "audio/vnd.nokia.mobile-xmf": {
        source: "iana"
      },
      "audio/vnd.nortel.vbk": {
        source: "iana"
      },
      "audio/vnd.nuera.ecelp4800": {
        source: "iana",
        extensions: ["ecelp4800"]
      },
      "audio/vnd.nuera.ecelp7470": {
        source: "iana",
        extensions: ["ecelp7470"]
      },
      "audio/vnd.nuera.ecelp9600": {
        source: "iana",
        extensions: ["ecelp9600"]
      },
      "audio/vnd.octel.sbc": {
        source: "iana"
      },
      "audio/vnd.presonus.multitrack": {
        source: "iana"
      },
      "audio/vnd.qcelp": {
        source: "iana"
      },
      "audio/vnd.rhetorex.32kadpcm": {
        source: "iana"
      },
      "audio/vnd.rip": {
        source: "iana",
        extensions: ["rip"]
      },
      "audio/vnd.rn-realaudio": {
        compressible: false
      },
      "audio/vnd.sealedmedia.softseal.mpeg": {
        source: "iana"
      },
      "audio/vnd.vmx.cvsd": {
        source: "iana"
      },
      "audio/vnd.wave": {
        compressible: false
      },
      "audio/vorbis": {
        source: "iana",
        compressible: false
      },
      "audio/vorbis-config": {
        source: "iana"
      },
      "audio/wav": {
        compressible: false,
        extensions: ["wav"]
      },
      "audio/wave": {
        compressible: false,
        extensions: ["wav"]
      },
      "audio/webm": {
        source: "apache",
        compressible: false,
        extensions: ["weba"]
      },
      "audio/x-aac": {
        source: "apache",
        compressible: false,
        extensions: ["aac"]
      },
      "audio/x-aiff": {
        source: "apache",
        extensions: ["aif", "aiff", "aifc"]
      },
      "audio/x-caf": {
        source: "apache",
        compressible: false,
        extensions: ["caf"]
      },
      "audio/x-flac": {
        source: "apache",
        extensions: ["flac"]
      },
      "audio/x-m4a": {
        source: "nginx",
        extensions: ["m4a"]
      },
      "audio/x-matroska": {
        source: "apache",
        extensions: ["mka"]
      },
      "audio/x-mpegurl": {
        source: "apache",
        extensions: ["m3u"]
      },
      "audio/x-ms-wax": {
        source: "apache",
        extensions: ["wax"]
      },
      "audio/x-ms-wma": {
        source: "apache",
        extensions: ["wma"]
      },
      "audio/x-pn-realaudio": {
        source: "apache",
        extensions: ["ram", "ra"]
      },
      "audio/x-pn-realaudio-plugin": {
        source: "apache",
        extensions: ["rmp"]
      },
      "audio/x-realaudio": {
        source: "nginx",
        extensions: ["ra"]
      },
      "audio/x-tta": {
        source: "apache"
      },
      "audio/x-wav": {
        source: "apache",
        extensions: ["wav"]
      },
      "audio/xm": {
        source: "apache",
        extensions: ["xm"]
      },
      "chemical/x-cdx": {
        source: "apache",
        extensions: ["cdx"]
      },
      "chemical/x-cif": {
        source: "apache",
        extensions: ["cif"]
      },
      "chemical/x-cmdf": {
        source: "apache",
        extensions: ["cmdf"]
      },
      "chemical/x-cml": {
        source: "apache",
        extensions: ["cml"]
      },
      "chemical/x-csml": {
        source: "apache",
        extensions: ["csml"]
      },
      "chemical/x-pdb": {
        source: "apache"
      },
      "chemical/x-xyz": {
        source: "apache",
        extensions: ["xyz"]
      },
      "font/collection": {
        source: "iana",
        extensions: ["ttc"]
      },
      "font/otf": {
        source: "iana",
        compressible: true,
        extensions: ["otf"]
      },
      "font/sfnt": {
        source: "iana"
      },
      "font/ttf": {
        source: "iana",
        compressible: true,
        extensions: ["ttf"]
      },
      "font/woff": {
        source: "iana",
        extensions: ["woff"]
      },
      "font/woff2": {
        source: "iana",
        extensions: ["woff2"]
      },
      "image/aces": {
        source: "iana",
        extensions: ["exr"]
      },
      "image/apng": {
        compressible: false,
        extensions: ["apng"]
      },
      "image/avci": {
        source: "iana",
        extensions: ["avci"]
      },
      "image/avcs": {
        source: "iana",
        extensions: ["avcs"]
      },
      "image/avif": {
        source: "iana",
        compressible: false,
        extensions: ["avif"]
      },
      "image/bmp": {
        source: "iana",
        compressible: true,
        extensions: ["bmp"]
      },
      "image/cgm": {
        source: "iana",
        extensions: ["cgm"]
      },
      "image/dicom-rle": {
        source: "iana",
        extensions: ["drle"]
      },
      "image/emf": {
        source: "iana",
        extensions: ["emf"]
      },
      "image/fits": {
        source: "iana",
        extensions: ["fits"]
      },
      "image/g3fax": {
        source: "iana",
        extensions: ["g3"]
      },
      "image/gif": {
        source: "iana",
        compressible: false,
        extensions: ["gif"]
      },
      "image/heic": {
        source: "iana",
        extensions: ["heic"]
      },
      "image/heic-sequence": {
        source: "iana",
        extensions: ["heics"]
      },
      "image/heif": {
        source: "iana",
        extensions: ["heif"]
      },
      "image/heif-sequence": {
        source: "iana",
        extensions: ["heifs"]
      },
      "image/hej2k": {
        source: "iana",
        extensions: ["hej2"]
      },
      "image/hsj2": {
        source: "iana",
        extensions: ["hsj2"]
      },
      "image/ief": {
        source: "iana",
        extensions: ["ief"]
      },
      "image/jls": {
        source: "iana",
        extensions: ["jls"]
      },
      "image/jp2": {
        source: "iana",
        compressible: false,
        extensions: ["jp2", "jpg2"]
      },
      "image/jpeg": {
        source: "iana",
        compressible: false,
        extensions: ["jpeg", "jpg", "jpe"]
      },
      "image/jph": {
        source: "iana",
        extensions: ["jph"]
      },
      "image/jphc": {
        source: "iana",
        extensions: ["jhc"]
      },
      "image/jpm": {
        source: "iana",
        compressible: false,
        extensions: ["jpm"]
      },
      "image/jpx": {
        source: "iana",
        compressible: false,
        extensions: ["jpx", "jpf"]
      },
      "image/jxr": {
        source: "iana",
        extensions: ["jxr"]
      },
      "image/jxra": {
        source: "iana",
        extensions: ["jxra"]
      },
      "image/jxrs": {
        source: "iana",
        extensions: ["jxrs"]
      },
      "image/jxs": {
        source: "iana",
        extensions: ["jxs"]
      },
      "image/jxsc": {
        source: "iana",
        extensions: ["jxsc"]
      },
      "image/jxsi": {
        source: "iana",
        extensions: ["jxsi"]
      },
      "image/jxss": {
        source: "iana",
        extensions: ["jxss"]
      },
      "image/ktx": {
        source: "iana",
        extensions: ["ktx"]
      },
      "image/ktx2": {
        source: "iana",
        extensions: ["ktx2"]
      },
      "image/naplps": {
        source: "iana"
      },
      "image/pjpeg": {
        compressible: false
      },
      "image/png": {
        source: "iana",
        compressible: false,
        extensions: ["png"]
      },
      "image/prs.btif": {
        source: "iana",
        extensions: ["btif"]
      },
      "image/prs.pti": {
        source: "iana",
        extensions: ["pti"]
      },
      "image/pwg-raster": {
        source: "iana"
      },
      "image/sgi": {
        source: "apache",
        extensions: ["sgi"]
      },
      "image/svg+xml": {
        source: "iana",
        compressible: true,
        extensions: ["svg", "svgz"]
      },
      "image/t38": {
        source: "iana",
        extensions: ["t38"]
      },
      "image/tiff": {
        source: "iana",
        compressible: false,
        extensions: ["tif", "tiff"]
      },
      "image/tiff-fx": {
        source: "iana",
        extensions: ["tfx"]
      },
      "image/vnd.adobe.photoshop": {
        source: "iana",
        compressible: true,
        extensions: ["psd"]
      },
      "image/vnd.airzip.accelerator.azv": {
        source: "iana",
        extensions: ["azv"]
      },
      "image/vnd.cns.inf2": {
        source: "iana"
      },
      "image/vnd.dece.graphic": {
        source: "iana",
        extensions: ["uvi", "uvvi", "uvg", "uvvg"]
      },
      "image/vnd.djvu": {
        source: "iana",
        extensions: ["djvu", "djv"]
      },
      "image/vnd.dvb.subtitle": {
        source: "iana",
        extensions: ["sub"]
      },
      "image/vnd.dwg": {
        source: "iana",
        extensions: ["dwg"]
      },
      "image/vnd.dxf": {
        source: "iana",
        extensions: ["dxf"]
      },
      "image/vnd.fastbidsheet": {
        source: "iana",
        extensions: ["fbs"]
      },
      "image/vnd.fpx": {
        source: "iana",
        extensions: ["fpx"]
      },
      "image/vnd.fst": {
        source: "iana",
        extensions: ["fst"]
      },
      "image/vnd.fujixerox.edmics-mmr": {
        source: "iana",
        extensions: ["mmr"]
      },
      "image/vnd.fujixerox.edmics-rlc": {
        source: "iana",
        extensions: ["rlc"]
      },
      "image/vnd.globalgraphics.pgb": {
        source: "iana"
      },
      "image/vnd.microsoft.icon": {
        source: "iana",
        compressible: true,
        extensions: ["ico"]
      },
      "image/vnd.mix": {
        source: "iana"
      },
      "image/vnd.mozilla.apng": {
        source: "iana"
      },
      "image/vnd.ms-dds": {
        compressible: true,
        extensions: ["dds"]
      },
      "image/vnd.ms-modi": {
        source: "iana",
        extensions: ["mdi"]
      },
      "image/vnd.ms-photo": {
        source: "apache",
        extensions: ["wdp"]
      },
      "image/vnd.net-fpx": {
        source: "iana",
        extensions: ["npx"]
      },
      "image/vnd.pco.b16": {
        source: "iana",
        extensions: ["b16"]
      },
      "image/vnd.radiance": {
        source: "iana"
      },
      "image/vnd.sealed.png": {
        source: "iana"
      },
      "image/vnd.sealedmedia.softseal.gif": {
        source: "iana"
      },
      "image/vnd.sealedmedia.softseal.jpg": {
        source: "iana"
      },
      "image/vnd.svf": {
        source: "iana"
      },
      "image/vnd.tencent.tap": {
        source: "iana",
        extensions: ["tap"]
      },
      "image/vnd.valve.source.texture": {
        source: "iana",
        extensions: ["vtf"]
      },
      "image/vnd.wap.wbmp": {
        source: "iana",
        extensions: ["wbmp"]
      },
      "image/vnd.xiff": {
        source: "iana",
        extensions: ["xif"]
      },
      "image/vnd.zbrush.pcx": {
        source: "iana",
        extensions: ["pcx"]
      },
      "image/webp": {
        source: "apache",
        extensions: ["webp"]
      },
      "image/wmf": {
        source: "iana",
        extensions: ["wmf"]
      },
      "image/x-3ds": {
        source: "apache",
        extensions: ["3ds"]
      },
      "image/x-cmu-raster": {
        source: "apache",
        extensions: ["ras"]
      },
      "image/x-cmx": {
        source: "apache",
        extensions: ["cmx"]
      },
      "image/x-freehand": {
        source: "apache",
        extensions: ["fh", "fhc", "fh4", "fh5", "fh7"]
      },
      "image/x-icon": {
        source: "apache",
        compressible: true,
        extensions: ["ico"]
      },
      "image/x-jng": {
        source: "nginx",
        extensions: ["jng"]
      },
      "image/x-mrsid-image": {
        source: "apache",
        extensions: ["sid"]
      },
      "image/x-ms-bmp": {
        source: "nginx",
        compressible: true,
        extensions: ["bmp"]
      },
      "image/x-pcx": {
        source: "apache",
        extensions: ["pcx"]
      },
      "image/x-pict": {
        source: "apache",
        extensions: ["pic", "pct"]
      },
      "image/x-portable-anymap": {
        source: "apache",
        extensions: ["pnm"]
      },
      "image/x-portable-bitmap": {
        source: "apache",
        extensions: ["pbm"]
      },
      "image/x-portable-graymap": {
        source: "apache",
        extensions: ["pgm"]
      },
      "image/x-portable-pixmap": {
        source: "apache",
        extensions: ["ppm"]
      },
      "image/x-rgb": {
        source: "apache",
        extensions: ["rgb"]
      },
      "image/x-tga": {
        source: "apache",
        extensions: ["tga"]
      },
      "image/x-xbitmap": {
        source: "apache",
        extensions: ["xbm"]
      },
      "image/x-xcf": {
        compressible: false
      },
      "image/x-xpixmap": {
        source: "apache",
        extensions: ["xpm"]
      },
      "image/x-xwindowdump": {
        source: "apache",
        extensions: ["xwd"]
      },
      "message/cpim": {
        source: "iana"
      },
      "message/delivery-status": {
        source: "iana"
      },
      "message/disposition-notification": {
        source: "iana",
        extensions: [
          "disposition-notification"
        ]
      },
      "message/external-body": {
        source: "iana"
      },
      "message/feedback-report": {
        source: "iana"
      },
      "message/global": {
        source: "iana",
        extensions: ["u8msg"]
      },
      "message/global-delivery-status": {
        source: "iana",
        extensions: ["u8dsn"]
      },
      "message/global-disposition-notification": {
        source: "iana",
        extensions: ["u8mdn"]
      },
      "message/global-headers": {
        source: "iana",
        extensions: ["u8hdr"]
      },
      "message/http": {
        source: "iana",
        compressible: false
      },
      "message/imdn+xml": {
        source: "iana",
        compressible: true
      },
      "message/news": {
        source: "iana"
      },
      "message/partial": {
        source: "iana",
        compressible: false
      },
      "message/rfc822": {
        source: "iana",
        compressible: true,
        extensions: ["eml", "mime"]
      },
      "message/s-http": {
        source: "iana"
      },
      "message/sip": {
        source: "iana"
      },
      "message/sipfrag": {
        source: "iana"
      },
      "message/tracking-status": {
        source: "iana"
      },
      "message/vnd.si.simp": {
        source: "iana"
      },
      "message/vnd.wfa.wsc": {
        source: "iana",
        extensions: ["wsc"]
      },
      "model/3mf": {
        source: "iana",
        extensions: ["3mf"]
      },
      "model/e57": {
        source: "iana"
      },
      "model/gltf+json": {
        source: "iana",
        compressible: true,
        extensions: ["gltf"]
      },
      "model/gltf-binary": {
        source: "iana",
        compressible: true,
        extensions: ["glb"]
      },
      "model/iges": {
        source: "iana",
        compressible: false,
        extensions: ["igs", "iges"]
      },
      "model/mesh": {
        source: "iana",
        compressible: false,
        extensions: ["msh", "mesh", "silo"]
      },
      "model/mtl": {
        source: "iana",
        extensions: ["mtl"]
      },
      "model/obj": {
        source: "iana",
        extensions: ["obj"]
      },
      "model/step": {
        source: "iana"
      },
      "model/step+xml": {
        source: "iana",
        compressible: true,
        extensions: ["stpx"]
      },
      "model/step+zip": {
        source: "iana",
        compressible: false,
        extensions: ["stpz"]
      },
      "model/step-xml+zip": {
        source: "iana",
        compressible: false,
        extensions: ["stpxz"]
      },
      "model/stl": {
        source: "iana",
        extensions: ["stl"]
      },
      "model/vnd.collada+xml": {
        source: "iana",
        compressible: true,
        extensions: ["dae"]
      },
      "model/vnd.dwf": {
        source: "iana",
        extensions: ["dwf"]
      },
      "model/vnd.flatland.3dml": {
        source: "iana"
      },
      "model/vnd.gdl": {
        source: "iana",
        extensions: ["gdl"]
      },
      "model/vnd.gs-gdl": {
        source: "apache"
      },
      "model/vnd.gs.gdl": {
        source: "iana"
      },
      "model/vnd.gtw": {
        source: "iana",
        extensions: ["gtw"]
      },
      "model/vnd.moml+xml": {
        source: "iana",
        compressible: true
      },
      "model/vnd.mts": {
        source: "iana",
        extensions: ["mts"]
      },
      "model/vnd.opengex": {
        source: "iana",
        extensions: ["ogex"]
      },
      "model/vnd.parasolid.transmit.binary": {
        source: "iana",
        extensions: ["x_b"]
      },
      "model/vnd.parasolid.transmit.text": {
        source: "iana",
        extensions: ["x_t"]
      },
      "model/vnd.pytha.pyox": {
        source: "iana"
      },
      "model/vnd.rosette.annotated-data-model": {
        source: "iana"
      },
      "model/vnd.sap.vds": {
        source: "iana",
        extensions: ["vds"]
      },
      "model/vnd.usdz+zip": {
        source: "iana",
        compressible: false,
        extensions: ["usdz"]
      },
      "model/vnd.valve.source.compiled-map": {
        source: "iana",
        extensions: ["bsp"]
      },
      "model/vnd.vtu": {
        source: "iana",
        extensions: ["vtu"]
      },
      "model/vrml": {
        source: "iana",
        compressible: false,
        extensions: ["wrl", "vrml"]
      },
      "model/x3d+binary": {
        source: "apache",
        compressible: false,
        extensions: ["x3db", "x3dbz"]
      },
      "model/x3d+fastinfoset": {
        source: "iana",
        extensions: ["x3db"]
      },
      "model/x3d+vrml": {
        source: "apache",
        compressible: false,
        extensions: ["x3dv", "x3dvz"]
      },
      "model/x3d+xml": {
        source: "iana",
        compressible: true,
        extensions: ["x3d", "x3dz"]
      },
      "model/x3d-vrml": {
        source: "iana",
        extensions: ["x3dv"]
      },
      "multipart/alternative": {
        source: "iana",
        compressible: false
      },
      "multipart/appledouble": {
        source: "iana"
      },
      "multipart/byteranges": {
        source: "iana"
      },
      "multipart/digest": {
        source: "iana"
      },
      "multipart/encrypted": {
        source: "iana",
        compressible: false
      },
      "multipart/form-data": {
        source: "iana",
        compressible: false
      },
      "multipart/header-set": {
        source: "iana"
      },
      "multipart/mixed": {
        source: "iana"
      },
      "multipart/multilingual": {
        source: "iana"
      },
      "multipart/parallel": {
        source: "iana"
      },
      "multipart/related": {
        source: "iana",
        compressible: false
      },
      "multipart/report": {
        source: "iana"
      },
      "multipart/signed": {
        source: "iana",
        compressible: false
      },
      "multipart/vnd.bint.med-plus": {
        source: "iana"
      },
      "multipart/voice-message": {
        source: "iana"
      },
      "multipart/x-mixed-replace": {
        source: "iana"
      },
      "text/1d-interleaved-parityfec": {
        source: "iana"
      },
      "text/cache-manifest": {
        source: "iana",
        compressible: true,
        extensions: ["appcache", "manifest"]
      },
      "text/calendar": {
        source: "iana",
        extensions: ["ics", "ifb"]
      },
      "text/calender": {
        compressible: true
      },
      "text/cmd": {
        compressible: true
      },
      "text/coffeescript": {
        extensions: ["coffee", "litcoffee"]
      },
      "text/cql": {
        source: "iana"
      },
      "text/cql-expression": {
        source: "iana"
      },
      "text/cql-identifier": {
        source: "iana"
      },
      "text/css": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["css"]
      },
      "text/csv": {
        source: "iana",
        compressible: true,
        extensions: ["csv"]
      },
      "text/csv-schema": {
        source: "iana"
      },
      "text/directory": {
        source: "iana"
      },
      "text/dns": {
        source: "iana"
      },
      "text/ecmascript": {
        source: "iana"
      },
      "text/encaprtp": {
        source: "iana"
      },
      "text/enriched": {
        source: "iana"
      },
      "text/fhirpath": {
        source: "iana"
      },
      "text/flexfec": {
        source: "iana"
      },
      "text/fwdred": {
        source: "iana"
      },
      "text/gff3": {
        source: "iana"
      },
      "text/grammar-ref-list": {
        source: "iana"
      },
      "text/html": {
        source: "iana",
        compressible: true,
        extensions: ["html", "htm", "shtml"]
      },
      "text/jade": {
        extensions: ["jade"]
      },
      "text/javascript": {
        source: "iana",
        compressible: true
      },
      "text/jcr-cnd": {
        source: "iana"
      },
      "text/jsx": {
        compressible: true,
        extensions: ["jsx"]
      },
      "text/less": {
        compressible: true,
        extensions: ["less"]
      },
      "text/markdown": {
        source: "iana",
        compressible: true,
        extensions: ["markdown", "md"]
      },
      "text/mathml": {
        source: "nginx",
        extensions: ["mml"]
      },
      "text/mdx": {
        compressible: true,
        extensions: ["mdx"]
      },
      "text/mizar": {
        source: "iana"
      },
      "text/n3": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["n3"]
      },
      "text/parameters": {
        source: "iana",
        charset: "UTF-8"
      },
      "text/parityfec": {
        source: "iana"
      },
      "text/plain": {
        source: "iana",
        compressible: true,
        extensions: ["txt", "text", "conf", "def", "list", "log", "in", "ini"]
      },
      "text/provenance-notation": {
        source: "iana",
        charset: "UTF-8"
      },
      "text/prs.fallenstein.rst": {
        source: "iana"
      },
      "text/prs.lines.tag": {
        source: "iana",
        extensions: ["dsc"]
      },
      "text/prs.prop.logic": {
        source: "iana"
      },
      "text/raptorfec": {
        source: "iana"
      },
      "text/red": {
        source: "iana"
      },
      "text/rfc822-headers": {
        source: "iana"
      },
      "text/richtext": {
        source: "iana",
        compressible: true,
        extensions: ["rtx"]
      },
      "text/rtf": {
        source: "iana",
        compressible: true,
        extensions: ["rtf"]
      },
      "text/rtp-enc-aescm128": {
        source: "iana"
      },
      "text/rtploopback": {
        source: "iana"
      },
      "text/rtx": {
        source: "iana"
      },
      "text/sgml": {
        source: "iana",
        extensions: ["sgml", "sgm"]
      },
      "text/shaclc": {
        source: "iana"
      },
      "text/shex": {
        source: "iana",
        extensions: ["shex"]
      },
      "text/slim": {
        extensions: ["slim", "slm"]
      },
      "text/spdx": {
        source: "iana",
        extensions: ["spdx"]
      },
      "text/strings": {
        source: "iana"
      },
      "text/stylus": {
        extensions: ["stylus", "styl"]
      },
      "text/t140": {
        source: "iana"
      },
      "text/tab-separated-values": {
        source: "iana",
        compressible: true,
        extensions: ["tsv"]
      },
      "text/troff": {
        source: "iana",
        extensions: ["t", "tr", "roff", "man", "me", "ms"]
      },
      "text/turtle": {
        source: "iana",
        charset: "UTF-8",
        extensions: ["ttl"]
      },
      "text/ulpfec": {
        source: "iana"
      },
      "text/uri-list": {
        source: "iana",
        compressible: true,
        extensions: ["uri", "uris", "urls"]
      },
      "text/vcard": {
        source: "iana",
        compressible: true,
        extensions: ["vcard"]
      },
      "text/vnd.a": {
        source: "iana"
      },
      "text/vnd.abc": {
        source: "iana"
      },
      "text/vnd.ascii-art": {
        source: "iana"
      },
      "text/vnd.curl": {
        source: "iana",
        extensions: ["curl"]
      },
      "text/vnd.curl.dcurl": {
        source: "apache",
        extensions: ["dcurl"]
      },
      "text/vnd.curl.mcurl": {
        source: "apache",
        extensions: ["mcurl"]
      },
      "text/vnd.curl.scurl": {
        source: "apache",
        extensions: ["scurl"]
      },
      "text/vnd.debian.copyright": {
        source: "iana",
        charset: "UTF-8"
      },
      "text/vnd.dmclientscript": {
        source: "iana"
      },
      "text/vnd.dvb.subtitle": {
        source: "iana",
        extensions: ["sub"]
      },
      "text/vnd.esmertec.theme-descriptor": {
        source: "iana",
        charset: "UTF-8"
      },
      "text/vnd.familysearch.gedcom": {
        source: "iana",
        extensions: ["ged"]
      },
      "text/vnd.ficlab.flt": {
        source: "iana"
      },
      "text/vnd.fly": {
        source: "iana",
        extensions: ["fly"]
      },
      "text/vnd.fmi.flexstor": {
        source: "iana",
        extensions: ["flx"]
      },
      "text/vnd.gml": {
        source: "iana"
      },
      "text/vnd.graphviz": {
        source: "iana",
        extensions: ["gv"]
      },
      "text/vnd.hans": {
        source: "iana"
      },
      "text/vnd.hgl": {
        source: "iana"
      },
      "text/vnd.in3d.3dml": {
        source: "iana",
        extensions: ["3dml"]
      },
      "text/vnd.in3d.spot": {
        source: "iana",
        extensions: ["spot"]
      },
      "text/vnd.iptc.newsml": {
        source: "iana"
      },
      "text/vnd.iptc.nitf": {
        source: "iana"
      },
      "text/vnd.latex-z": {
        source: "iana"
      },
      "text/vnd.motorola.reflex": {
        source: "iana"
      },
      "text/vnd.ms-mediapackage": {
        source: "iana"
      },
      "text/vnd.net2phone.commcenter.command": {
        source: "iana"
      },
      "text/vnd.radisys.msml-basic-layout": {
        source: "iana"
      },
      "text/vnd.senx.warpscript": {
        source: "iana"
      },
      "text/vnd.si.uricatalogue": {
        source: "iana"
      },
      "text/vnd.sosi": {
        source: "iana"
      },
      "text/vnd.sun.j2me.app-descriptor": {
        source: "iana",
        charset: "UTF-8",
        extensions: ["jad"]
      },
      "text/vnd.trolltech.linguist": {
        source: "iana",
        charset: "UTF-8"
      },
      "text/vnd.wap.si": {
        source: "iana"
      },
      "text/vnd.wap.sl": {
        source: "iana"
      },
      "text/vnd.wap.wml": {
        source: "iana",
        extensions: ["wml"]
      },
      "text/vnd.wap.wmlscript": {
        source: "iana",
        extensions: ["wmls"]
      },
      "text/vtt": {
        source: "iana",
        charset: "UTF-8",
        compressible: true,
        extensions: ["vtt"]
      },
      "text/x-asm": {
        source: "apache",
        extensions: ["s", "asm"]
      },
      "text/x-c": {
        source: "apache",
        extensions: ["c", "cc", "cxx", "cpp", "h", "hh", "dic"]
      },
      "text/x-component": {
        source: "nginx",
        extensions: ["htc"]
      },
      "text/x-fortran": {
        source: "apache",
        extensions: ["f", "for", "f77", "f90"]
      },
      "text/x-gwt-rpc": {
        compressible: true
      },
      "text/x-handlebars-template": {
        extensions: ["hbs"]
      },
      "text/x-java-source": {
        source: "apache",
        extensions: ["java"]
      },
      "text/x-jquery-tmpl": {
        compressible: true
      },
      "text/x-lua": {
        extensions: ["lua"]
      },
      "text/x-markdown": {
        compressible: true,
        extensions: ["mkd"]
      },
      "text/x-nfo": {
        source: "apache",
        extensions: ["nfo"]
      },
      "text/x-opml": {
        source: "apache",
        extensions: ["opml"]
      },
      "text/x-org": {
        compressible: true,
        extensions: ["org"]
      },
      "text/x-pascal": {
        source: "apache",
        extensions: ["p", "pas"]
      },
      "text/x-processing": {
        compressible: true,
        extensions: ["pde"]
      },
      "text/x-sass": {
        extensions: ["sass"]
      },
      "text/x-scss": {
        extensions: ["scss"]
      },
      "text/x-setext": {
        source: "apache",
        extensions: ["etx"]
      },
      "text/x-sfv": {
        source: "apache",
        extensions: ["sfv"]
      },
      "text/x-suse-ymp": {
        compressible: true,
        extensions: ["ymp"]
      },
      "text/x-uuencode": {
        source: "apache",
        extensions: ["uu"]
      },
      "text/x-vcalendar": {
        source: "apache",
        extensions: ["vcs"]
      },
      "text/x-vcard": {
        source: "apache",
        extensions: ["vcf"]
      },
      "text/xml": {
        source: "iana",
        compressible: true,
        extensions: ["xml"]
      },
      "text/xml-external-parsed-entity": {
        source: "iana"
      },
      "text/yaml": {
        compressible: true,
        extensions: ["yaml", "yml"]
      },
      "video/1d-interleaved-parityfec": {
        source: "iana"
      },
      "video/3gpp": {
        source: "iana",
        extensions: ["3gp", "3gpp"]
      },
      "video/3gpp-tt": {
        source: "iana"
      },
      "video/3gpp2": {
        source: "iana",
        extensions: ["3g2"]
      },
      "video/av1": {
        source: "iana"
      },
      "video/bmpeg": {
        source: "iana"
      },
      "video/bt656": {
        source: "iana"
      },
      "video/celb": {
        source: "iana"
      },
      "video/dv": {
        source: "iana"
      },
      "video/encaprtp": {
        source: "iana"
      },
      "video/ffv1": {
        source: "iana"
      },
      "video/flexfec": {
        source: "iana"
      },
      "video/h261": {
        source: "iana",
        extensions: ["h261"]
      },
      "video/h263": {
        source: "iana",
        extensions: ["h263"]
      },
      "video/h263-1998": {
        source: "iana"
      },
      "video/h263-2000": {
        source: "iana"
      },
      "video/h264": {
        source: "iana",
        extensions: ["h264"]
      },
      "video/h264-rcdo": {
        source: "iana"
      },
      "video/h264-svc": {
        source: "iana"
      },
      "video/h265": {
        source: "iana"
      },
      "video/iso.segment": {
        source: "iana",
        extensions: ["m4s"]
      },
      "video/jpeg": {
        source: "iana",
        extensions: ["jpgv"]
      },
      "video/jpeg2000": {
        source: "iana"
      },
      "video/jpm": {
        source: "apache",
        extensions: ["jpm", "jpgm"]
      },
      "video/jxsv": {
        source: "iana"
      },
      "video/mj2": {
        source: "iana",
        extensions: ["mj2", "mjp2"]
      },
      "video/mp1s": {
        source: "iana"
      },
      "video/mp2p": {
        source: "iana"
      },
      "video/mp2t": {
        source: "iana",
        extensions: ["ts"]
      },
      "video/mp4": {
        source: "iana",
        compressible: false,
        extensions: ["mp4", "mp4v", "mpg4"]
      },
      "video/mp4v-es": {
        source: "iana"
      },
      "video/mpeg": {
        source: "iana",
        compressible: false,
        extensions: ["mpeg", "mpg", "mpe", "m1v", "m2v"]
      },
      "video/mpeg4-generic": {
        source: "iana"
      },
      "video/mpv": {
        source: "iana"
      },
      "video/nv": {
        source: "iana"
      },
      "video/ogg": {
        source: "iana",
        compressible: false,
        extensions: ["ogv"]
      },
      "video/parityfec": {
        source: "iana"
      },
      "video/pointer": {
        source: "iana"
      },
      "video/quicktime": {
        source: "iana",
        compressible: false,
        extensions: ["qt", "mov"]
      },
      "video/raptorfec": {
        source: "iana"
      },
      "video/raw": {
        source: "iana"
      },
      "video/rtp-enc-aescm128": {
        source: "iana"
      },
      "video/rtploopback": {
        source: "iana"
      },
      "video/rtx": {
        source: "iana"
      },
      "video/scip": {
        source: "iana"
      },
      "video/smpte291": {
        source: "iana"
      },
      "video/smpte292m": {
        source: "iana"
      },
      "video/ulpfec": {
        source: "iana"
      },
      "video/vc1": {
        source: "iana"
      },
      "video/vc2": {
        source: "iana"
      },
      "video/vnd.cctv": {
        source: "iana"
      },
      "video/vnd.dece.hd": {
        source: "iana",
        extensions: ["uvh", "uvvh"]
      },
      "video/vnd.dece.mobile": {
        source: "iana",
        extensions: ["uvm", "uvvm"]
      },
      "video/vnd.dece.mp4": {
        source: "iana"
      },
      "video/vnd.dece.pd": {
        source: "iana",
        extensions: ["uvp", "uvvp"]
      },
      "video/vnd.dece.sd": {
        source: "iana",
        extensions: ["uvs", "uvvs"]
      },
      "video/vnd.dece.video": {
        source: "iana",
        extensions: ["uvv", "uvvv"]
      },
      "video/vnd.directv.mpeg": {
        source: "iana"
      },
      "video/vnd.directv.mpeg-tts": {
        source: "iana"
      },
      "video/vnd.dlna.mpeg-tts": {
        source: "iana"
      },
      "video/vnd.dvb.file": {
        source: "iana",
        extensions: ["dvb"]
      },
      "video/vnd.fvt": {
        source: "iana",
        extensions: ["fvt"]
      },
      "video/vnd.hns.video": {
        source: "iana"
      },
      "video/vnd.iptvforum.1dparityfec-1010": {
        source: "iana"
      },
      "video/vnd.iptvforum.1dparityfec-2005": {
        source: "iana"
      },
      "video/vnd.iptvforum.2dparityfec-1010": {
        source: "iana"
      },
      "video/vnd.iptvforum.2dparityfec-2005": {
        source: "iana"
      },
      "video/vnd.iptvforum.ttsavc": {
        source: "iana"
      },
      "video/vnd.iptvforum.ttsmpeg2": {
        source: "iana"
      },
      "video/vnd.motorola.video": {
        source: "iana"
      },
      "video/vnd.motorola.videop": {
        source: "iana"
      },
      "video/vnd.mpegurl": {
        source: "iana",
        extensions: ["mxu", "m4u"]
      },
      "video/vnd.ms-playready.media.pyv": {
        source: "iana",
        extensions: ["pyv"]
      },
      "video/vnd.nokia.interleaved-multimedia": {
        source: "iana"
      },
      "video/vnd.nokia.mp4vr": {
        source: "iana"
      },
      "video/vnd.nokia.videovoip": {
        source: "iana"
      },
      "video/vnd.objectvideo": {
        source: "iana"
      },
      "video/vnd.radgamettools.bink": {
        source: "iana"
      },
      "video/vnd.radgamettools.smacker": {
        source: "iana"
      },
      "video/vnd.sealed.mpeg1": {
        source: "iana"
      },
      "video/vnd.sealed.mpeg4": {
        source: "iana"
      },
      "video/vnd.sealed.swf": {
        source: "iana"
      },
      "video/vnd.sealedmedia.softseal.mov": {
        source: "iana"
      },
      "video/vnd.uvvu.mp4": {
        source: "iana",
        extensions: ["uvu", "uvvu"]
      },
      "video/vnd.vivo": {
        source: "iana",
        extensions: ["viv"]
      },
      "video/vnd.youtube.yt": {
        source: "iana"
      },
      "video/vp8": {
        source: "iana"
      },
      "video/vp9": {
        source: "iana"
      },
      "video/webm": {
        source: "apache",
        compressible: false,
        extensions: ["webm"]
      },
      "video/x-f4v": {
        source: "apache",
        extensions: ["f4v"]
      },
      "video/x-fli": {
        source: "apache",
        extensions: ["fli"]
      },
      "video/x-flv": {
        source: "apache",
        compressible: false,
        extensions: ["flv"]
      },
      "video/x-m4v": {
        source: "apache",
        extensions: ["m4v"]
      },
      "video/x-matroska": {
        source: "apache",
        compressible: false,
        extensions: ["mkv", "mk3d", "mks"]
      },
      "video/x-mng": {
        source: "apache",
        extensions: ["mng"]
      },
      "video/x-ms-asf": {
        source: "apache",
        extensions: ["asf", "asx"]
      },
      "video/x-ms-vob": {
        source: "apache",
        extensions: ["vob"]
      },
      "video/x-ms-wm": {
        source: "apache",
        extensions: ["wm"]
      },
      "video/x-ms-wmv": {
        source: "apache",
        compressible: false,
        extensions: ["wmv"]
      },
      "video/x-ms-wmx": {
        source: "apache",
        extensions: ["wmx"]
      },
      "video/x-ms-wvx": {
        source: "apache",
        extensions: ["wvx"]
      },
      "video/x-msvideo": {
        source: "apache",
        extensions: ["avi"]
      },
      "video/x-sgi-movie": {
        source: "apache",
        extensions: ["movie"]
      },
      "video/x-smv": {
        source: "apache",
        extensions: ["smv"]
      },
      "x-conference/x-cooltalk": {
        source: "apache",
        extensions: ["ice"]
      },
      "x-shader/x-fragment": {
        compressible: true
      },
      "x-shader/x-vertex": {
        compressible: true
      }
    };
  }
});

// node_modules/mime-db/index.js
var require_mime_db = __commonJS({
  "node_modules/mime-db/index.js"(exports, module) {
    module.exports = require_db();
  }
});

// node_modules/mime-types/index.js
var require_mime_types = __commonJS({
  "node_modules/mime-types/index.js"(exports) {
    "use strict";
    var db = require_mime_db();
    var extname = __require("path").extname;
    var EXTRACT_TYPE_REGEXP = /^\s*([^;\s]*)(?:;|\s|$)/;
    var TEXT_TYPE_REGEXP = /^text\//i;
    exports.charset = charset;
    exports.charsets = { lookup: charset };
    exports.contentType = contentType;
    exports.extension = extension;
    exports.extensions = /* @__PURE__ */ Object.create(null);
    exports.lookup = lookup;
    exports.types = /* @__PURE__ */ Object.create(null);
    populateMaps(exports.extensions, exports.types);
    function charset(type) {
      if (!type || typeof type !== "string") {
        return false;
      }
      var match = EXTRACT_TYPE_REGEXP.exec(type);
      var mime = match && db[match[1].toLowerCase()];
      if (mime && mime.charset) {
        return mime.charset;
      }
      if (match && TEXT_TYPE_REGEXP.test(match[1])) {
        return "UTF-8";
      }
      return false;
    }
    function contentType(str) {
      if (!str || typeof str !== "string") {
        return false;
      }
      var mime = str.indexOf("/") === -1 ? exports.lookup(str) : str;
      if (!mime) {
        return false;
      }
      if (mime.indexOf("charset") === -1) {
        var charset2 = exports.charset(mime);
        if (charset2) mime += "; charset=" + charset2.toLowerCase();
      }
      return mime;
    }
    function extension(type) {
      if (!type || typeof type !== "string") {
        return false;
      }
      var match = EXTRACT_TYPE_REGEXP.exec(type);
      var exts = match && exports.extensions[match[1].toLowerCase()];
      if (!exts || !exts.length) {
        return false;
      }
      return exts[0];
    }
    function lookup(path3) {
      if (!path3 || typeof path3 !== "string") {
        return false;
      }
      var extension2 = extname("x." + path3).toLowerCase().substr(1);
      if (!extension2) {
        return false;
      }
      return exports.types[extension2] || false;
    }
    function populateMaps(extensions, types) {
      var preference = ["nginx", "apache", void 0, "iana"];
      Object.keys(db).forEach(function forEachMimeType(type) {
        var mime = db[type];
        var exts = mime.extensions;
        if (!exts || !exts.length) {
          return;
        }
        extensions[type] = exts;
        for (var i = 0; i < exts.length; i++) {
          var extension2 = exts[i];
          if (types[extension2]) {
            var from = preference.indexOf(db[types[extension2]].source);
            var to = preference.indexOf(mime.source);
            if (types[extension2] !== "application/octet-stream" && (from > to || from === to && types[extension2].substr(0, 12) === "application/")) {
              continue;
            }
          }
          types[extension2] = type;
        }
      });
    }
  }
});

// node_modules/type-is/index.js
var require_type_is = __commonJS({
  "node_modules/type-is/index.js"(exports, module) {
    "use strict";
    var typer = require_media_typer();
    var mime = require_mime_types();
    module.exports = typeofrequest;
    module.exports.is = typeis;
    module.exports.hasBody = hasbody;
    module.exports.normalize = normalize;
    module.exports.match = mimeMatch;
    function typeis(value, types_) {
      var i;
      var types = types_;
      var val = tryNormalizeType(value);
      if (!val) {
        return false;
      }
      if (types && !Array.isArray(types)) {
        types = new Array(arguments.length - 1);
        for (i = 0; i < types.length; i++) {
          types[i] = arguments[i + 1];
        }
      }
      if (!types || !types.length) {
        return val;
      }
      var type;
      for (i = 0; i < types.length; i++) {
        if (mimeMatch(normalize(type = types[i]), val)) {
          return type[0] === "+" || type.indexOf("*") !== -1 ? val : type;
        }
      }
      return false;
    }
    function hasbody(req) {
      return req.headers["transfer-encoding"] !== void 0 || !isNaN(req.headers["content-length"]);
    }
    function typeofrequest(req, types_) {
      var types = types_;
      if (!hasbody(req)) {
        return null;
      }
      if (arguments.length > 2) {
        types = new Array(arguments.length - 1);
        for (var i = 0; i < types.length; i++) {
          types[i] = arguments[i + 1];
        }
      }
      var value = req.headers["content-type"];
      return typeis(value, types);
    }
    function normalize(type) {
      if (typeof type !== "string") {
        return false;
      }
      switch (type) {
        case "urlencoded":
          return "application/x-www-form-urlencoded";
        case "multipart":
          return "multipart/*";
      }
      if (type[0] === "+") {
        return "*/*" + type;
      }
      return type.indexOf("/") === -1 ? mime.lookup(type) : type;
    }
    function mimeMatch(expected, actual) {
      if (expected === false) {
        return false;
      }
      var actualParts = actual.split("/");
      var expectedParts = expected.split("/");
      if (actualParts.length !== 2 || expectedParts.length !== 2) {
        return false;
      }
      if (expectedParts[0] !== "*" && expectedParts[0] !== actualParts[0]) {
        return false;
      }
      if (expectedParts[1].substr(0, 2) === "*+") {
        return expectedParts[1].length <= actualParts[1].length + 1 && expectedParts[1].substr(1) === actualParts[1].substr(1 - expectedParts[1].length);
      }
      if (expectedParts[1] !== "*" && expectedParts[1] !== actualParts[1]) {
        return false;
      }
      return true;
    }
    function normalizeType(value) {
      var type = typer.parse(value);
      type.parameters = void 0;
      return typer.format(type);
    }
    function tryNormalizeType(value) {
      if (!value) {
        return null;
      }
      try {
        return normalizeType(value);
      } catch (err) {
        return null;
      }
    }
  }
});

// node_modules/busboy/lib/utils.js
var require_utils = __commonJS({
  "node_modules/busboy/lib/utils.js"(exports, module) {
    "use strict";
    function parseContentType(str) {
      if (str.length === 0)
        return;
      const params = /* @__PURE__ */ Object.create(null);
      let i = 0;
      for (; i < str.length; ++i) {
        const code = str.charCodeAt(i);
        if (TOKEN[code] !== 1) {
          if (code !== 47 || i === 0)
            return;
          break;
        }
      }
      if (i === str.length)
        return;
      const type = str.slice(0, i).toLowerCase();
      const subtypeStart = ++i;
      for (; i < str.length; ++i) {
        const code = str.charCodeAt(i);
        if (TOKEN[code] !== 1) {
          if (i === subtypeStart)
            return;
          if (parseContentTypeParams(str, i, params) === void 0)
            return;
          break;
        }
      }
      if (i === subtypeStart)
        return;
      const subtype = str.slice(subtypeStart, i).toLowerCase();
      return { type, subtype, params };
    }
    function parseContentTypeParams(str, i, params) {
      while (i < str.length) {
        for (; i < str.length; ++i) {
          const code = str.charCodeAt(i);
          if (code !== 32 && code !== 9)
            break;
        }
        if (i === str.length)
          break;
        if (str.charCodeAt(i++) !== 59)
          return;
        for (; i < str.length; ++i) {
          const code = str.charCodeAt(i);
          if (code !== 32 && code !== 9)
            break;
        }
        if (i === str.length)
          return;
        let name;
        const nameStart = i;
        for (; i < str.length; ++i) {
          const code = str.charCodeAt(i);
          if (TOKEN[code] !== 1) {
            if (code !== 61)
              return;
            break;
          }
        }
        if (i === str.length)
          return;
        name = str.slice(nameStart, i);
        ++i;
        if (i === str.length)
          return;
        let value = "";
        let valueStart;
        if (str.charCodeAt(i) === 34) {
          valueStart = ++i;
          let escaping = false;
          for (; i < str.length; ++i) {
            const code = str.charCodeAt(i);
            if (code === 92) {
              if (escaping) {
                valueStart = i;
                escaping = false;
              } else {
                value += str.slice(valueStart, i);
                escaping = true;
              }
              continue;
            }
            if (code === 34) {
              if (escaping) {
                valueStart = i;
                escaping = false;
                continue;
              }
              value += str.slice(valueStart, i);
              break;
            }
            if (escaping) {
              valueStart = i - 1;
              escaping = false;
            }
            if (QDTEXT[code] !== 1)
              return;
          }
          if (i === str.length)
            return;
          ++i;
        } else {
          valueStart = i;
          for (; i < str.length; ++i) {
            const code = str.charCodeAt(i);
            if (TOKEN[code] !== 1) {
              if (i === valueStart)
                return;
              break;
            }
          }
          value = str.slice(valueStart, i);
        }
        name = name.toLowerCase();
        if (params[name] === void 0)
          params[name] = value;
      }
      return params;
    }
    function parseDisposition(str, defDecoder) {
      if (str.length === 0)
        return;
      const params = /* @__PURE__ */ Object.create(null);
      let i = 0;
      for (; i < str.length; ++i) {
        const code = str.charCodeAt(i);
        if (TOKEN[code] !== 1) {
          if (parseDispositionParams(str, i, params, defDecoder) === void 0)
            return;
          break;
        }
      }
      const type = str.slice(0, i).toLowerCase();
      return { type, params };
    }
    function parseDispositionParams(str, i, params, defDecoder) {
      while (i < str.length) {
        for (; i < str.length; ++i) {
          const code = str.charCodeAt(i);
          if (code !== 32 && code !== 9)
            break;
        }
        if (i === str.length)
          break;
        if (str.charCodeAt(i++) !== 59)
          return;
        for (; i < str.length; ++i) {
          const code = str.charCodeAt(i);
          if (code !== 32 && code !== 9)
            break;
        }
        if (i === str.length)
          return;
        let name;
        const nameStart = i;
        for (; i < str.length; ++i) {
          const code = str.charCodeAt(i);
          if (TOKEN[code] !== 1) {
            if (code === 61)
              break;
            return;
          }
        }
        if (i === str.length)
          return;
        let value = "";
        let valueStart;
        let charset;
        name = str.slice(nameStart, i);
        if (name.charCodeAt(name.length - 1) === 42) {
          const charsetStart = ++i;
          for (; i < str.length; ++i) {
            const code = str.charCodeAt(i);
            if (CHARSET[code] !== 1) {
              if (code !== 39)
                return;
              break;
            }
          }
          if (i === str.length)
            return;
          charset = str.slice(charsetStart, i);
          ++i;
          for (; i < str.length; ++i) {
            const code = str.charCodeAt(i);
            if (code === 39)
              break;
          }
          if (i === str.length)
            return;
          ++i;
          if (i === str.length)
            return;
          valueStart = i;
          let encode = 0;
          for (; i < str.length; ++i) {
            const code = str.charCodeAt(i);
            if (EXTENDED_VALUE[code] !== 1) {
              if (code === 37) {
                let hexUpper;
                let hexLower;
                if (i + 2 < str.length && (hexUpper = HEX_VALUES[str.charCodeAt(i + 1)]) !== -1 && (hexLower = HEX_VALUES[str.charCodeAt(i + 2)]) !== -1) {
                  const byteVal = (hexUpper << 4) + hexLower;
                  value += str.slice(valueStart, i);
                  value += String.fromCharCode(byteVal);
                  i += 2;
                  valueStart = i + 1;
                  if (byteVal >= 128)
                    encode = 2;
                  else if (encode === 0)
                    encode = 1;
                  continue;
                }
                return;
              }
              break;
            }
          }
          value += str.slice(valueStart, i);
          value = convertToUTF8(value, charset, encode);
          if (value === void 0)
            return;
        } else {
          ++i;
          if (i === str.length)
            return;
          if (str.charCodeAt(i) === 34) {
            valueStart = ++i;
            let escaping = false;
            for (; i < str.length; ++i) {
              const code = str.charCodeAt(i);
              if (code === 92) {
                if (escaping) {
                  valueStart = i;
                  escaping = false;
                } else {
                  value += str.slice(valueStart, i);
                  escaping = true;
                }
                continue;
              }
              if (code === 34) {
                if (escaping) {
                  valueStart = i;
                  escaping = false;
                  continue;
                }
                value += str.slice(valueStart, i);
                break;
              }
              if (escaping) {
                valueStart = i - 1;
                escaping = false;
              }
              if (QDTEXT[code] !== 1)
                return;
            }
            if (i === str.length)
              return;
            ++i;
          } else {
            valueStart = i;
            for (; i < str.length; ++i) {
              const code = str.charCodeAt(i);
              if (TOKEN[code] !== 1) {
                if (i === valueStart)
                  return;
                break;
              }
            }
            value = str.slice(valueStart, i);
          }
          value = defDecoder(value, 2);
          if (value === void 0)
            return;
        }
        name = name.toLowerCase();
        if (params[name] === void 0)
          params[name] = value;
      }
      return params;
    }
    function getDecoder(charset) {
      let lc;
      while (true) {
        switch (charset) {
          case "utf-8":
          case "utf8":
            return decoders.utf8;
          case "latin1":
          case "ascii":
          // TODO: Make these a separate, strict decoder?
          case "us-ascii":
          case "iso-8859-1":
          case "iso8859-1":
          case "iso88591":
          case "iso_8859-1":
          case "windows-1252":
          case "iso_8859-1:1987":
          case "cp1252":
          case "x-cp1252":
            return decoders.latin1;
          case "utf16le":
          case "utf-16le":
          case "ucs2":
          case "ucs-2":
            return decoders.utf16le;
          case "base64":
            return decoders.base64;
          default:
            if (lc === void 0) {
              lc = true;
              charset = charset.toLowerCase();
              continue;
            }
            return decoders.other.bind(charset);
        }
      }
    }
    var decoders = {
      utf8: (data, hint) => {
        if (data.length === 0)
          return "";
        if (typeof data === "string") {
          if (hint < 2)
            return data;
          data = Buffer.from(data, "latin1");
        }
        return data.utf8Slice(0, data.length);
      },
      latin1: (data, hint) => {
        if (data.length === 0)
          return "";
        if (typeof data === "string")
          return data;
        return data.latin1Slice(0, data.length);
      },
      utf16le: (data, hint) => {
        if (data.length === 0)
          return "";
        if (typeof data === "string")
          data = Buffer.from(data, "latin1");
        return data.ucs2Slice(0, data.length);
      },
      base64: (data, hint) => {
        if (data.length === 0)
          return "";
        if (typeof data === "string")
          data = Buffer.from(data, "latin1");
        return data.base64Slice(0, data.length);
      },
      other: (data, hint) => {
        if (data.length === 0)
          return "";
        if (typeof data === "string")
          data = Buffer.from(data, "latin1");
        try {
          const decoder = new TextDecoder(exports);
          return decoder.decode(data);
        } catch {
        }
      }
    };
    function convertToUTF8(data, charset, hint) {
      const decode = getDecoder(charset);
      if (decode)
        return decode(data, hint);
    }
    function basename(path3) {
      if (typeof path3 !== "string")
        return "";
      for (let i = path3.length - 1; i >= 0; --i) {
        switch (path3.charCodeAt(i)) {
          case 47:
          // '/'
          case 92:
            path3 = path3.slice(i + 1);
            return path3 === ".." || path3 === "." ? "" : path3;
        }
      }
      return path3 === ".." || path3 === "." ? "" : path3;
    }
    var TOKEN = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ];
    var QDTEXT = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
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
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ];
    var CHARSET = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ];
    var EXTENDED_VALUE = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ];
    var HEX_VALUES = [
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      10,
      11,
      12,
      13,
      14,
      15,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      10,
      11,
      12,
      13,
      14,
      15,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1
    ];
    module.exports = {
      basename,
      convertToUTF8,
      getDecoder,
      parseContentType,
      parseDisposition
    };
  }
});

// node_modules/streamsearch/lib/sbmh.js
var require_sbmh = __commonJS({
  "node_modules/streamsearch/lib/sbmh.js"(exports, module) {
    "use strict";
    function memcmp(buf1, pos1, buf2, pos2, num) {
      for (let i = 0; i < num; ++i) {
        if (buf1[pos1 + i] !== buf2[pos2 + i])
          return false;
      }
      return true;
    }
    var SBMH = class {
      constructor(needle, cb) {
        if (typeof cb !== "function")
          throw new Error("Missing match callback");
        if (typeof needle === "string")
          needle = Buffer.from(needle);
        else if (!Buffer.isBuffer(needle))
          throw new Error(`Expected Buffer for needle, got ${typeof needle}`);
        const needleLen = needle.length;
        this.maxMatches = Infinity;
        this.matches = 0;
        this._cb = cb;
        this._lookbehindSize = 0;
        this._needle = needle;
        this._bufPos = 0;
        this._lookbehind = Buffer.allocUnsafe(needleLen);
        this._occ = [
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen,
          needleLen
        ];
        if (needleLen > 1) {
          for (let i = 0; i < needleLen - 1; ++i)
            this._occ[needle[i]] = needleLen - 1 - i;
        }
      }
      reset() {
        this.matches = 0;
        this._lookbehindSize = 0;
        this._bufPos = 0;
      }
      push(chunk, pos) {
        let result;
        if (!Buffer.isBuffer(chunk))
          chunk = Buffer.from(chunk, "latin1");
        const chunkLen = chunk.length;
        this._bufPos = pos || 0;
        while (result !== chunkLen && this.matches < this.maxMatches)
          result = feed(this, chunk);
        return result;
      }
      destroy() {
        const lbSize = this._lookbehindSize;
        if (lbSize)
          this._cb(false, this._lookbehind, 0, lbSize, false);
        this.reset();
      }
    };
    function feed(self, data) {
      const len = data.length;
      const needle = self._needle;
      const needleLen = needle.length;
      let pos = -self._lookbehindSize;
      const lastNeedleCharPos = needleLen - 1;
      const lastNeedleChar = needle[lastNeedleCharPos];
      const end = len - needleLen;
      const occ = self._occ;
      const lookbehind = self._lookbehind;
      if (pos < 0) {
        while (pos < 0 && pos <= end) {
          const nextPos = pos + lastNeedleCharPos;
          const ch = nextPos < 0 ? lookbehind[self._lookbehindSize + nextPos] : data[nextPos];
          if (ch === lastNeedleChar && matchNeedle(self, data, pos, lastNeedleCharPos)) {
            self._lookbehindSize = 0;
            ++self.matches;
            if (pos > -self._lookbehindSize)
              self._cb(true, lookbehind, 0, self._lookbehindSize + pos, false);
            else
              self._cb(true, void 0, 0, 0, true);
            return self._bufPos = pos + needleLen;
          }
          pos += occ[ch];
        }
        while (pos < 0 && !matchNeedle(self, data, pos, len - pos))
          ++pos;
        if (pos < 0) {
          const bytesToCutOff = self._lookbehindSize + pos;
          if (bytesToCutOff > 0) {
            self._cb(false, lookbehind, 0, bytesToCutOff, false);
          }
          self._lookbehindSize -= bytesToCutOff;
          lookbehind.copy(lookbehind, 0, bytesToCutOff, self._lookbehindSize);
          lookbehind.set(data, self._lookbehindSize);
          self._lookbehindSize += len;
          self._bufPos = len;
          return len;
        }
        self._cb(false, lookbehind, 0, self._lookbehindSize, false);
        self._lookbehindSize = 0;
      }
      pos += self._bufPos;
      const firstNeedleChar = needle[0];
      while (pos <= end) {
        const ch = data[pos + lastNeedleCharPos];
        if (ch === lastNeedleChar && data[pos] === firstNeedleChar && memcmp(needle, 0, data, pos, lastNeedleCharPos)) {
          ++self.matches;
          if (pos > 0)
            self._cb(true, data, self._bufPos, pos, true);
          else
            self._cb(true, void 0, 0, 0, true);
          return self._bufPos = pos + needleLen;
        }
        pos += occ[ch];
      }
      while (pos < len) {
        if (data[pos] !== firstNeedleChar || !memcmp(data, pos, needle, 0, len - pos)) {
          ++pos;
          continue;
        }
        data.copy(lookbehind, 0, pos, len);
        self._lookbehindSize = len - pos;
        break;
      }
      if (pos > 0)
        self._cb(false, data, self._bufPos, pos < len ? pos : len, true);
      self._bufPos = len;
      return len;
    }
    function matchNeedle(self, data, pos, len) {
      const lb = self._lookbehind;
      const lbSize = self._lookbehindSize;
      const needle = self._needle;
      for (let i = 0; i < len; ++i, ++pos) {
        const ch = pos < 0 ? lb[lbSize + pos] : data[pos];
        if (ch !== needle[i])
          return false;
      }
      return true;
    }
    module.exports = SBMH;
  }
});

// node_modules/busboy/lib/types/multipart.js
var require_multipart = __commonJS({
  "node_modules/busboy/lib/types/multipart.js"(exports, module) {
    "use strict";
    var { Readable, Writable } = __require("stream");
    var StreamSearch = require_sbmh();
    var {
      basename,
      convertToUTF8,
      getDecoder,
      parseContentType,
      parseDisposition
    } = require_utils();
    var BUF_CRLF = Buffer.from("\r\n");
    var BUF_CR = Buffer.from("\r");
    var BUF_DASH = Buffer.from("-");
    function noop() {
    }
    var MAX_HEADER_PAIRS = 2e3;
    var MAX_HEADER_SIZE = 16 * 1024;
    var HPARSER_NAME = 0;
    var HPARSER_PRE_OWS = 1;
    var HPARSER_VALUE = 2;
    var HeaderParser = class {
      constructor(cb) {
        this.header = /* @__PURE__ */ Object.create(null);
        this.pairCount = 0;
        this.byteCount = 0;
        this.state = HPARSER_NAME;
        this.name = "";
        this.value = "";
        this.crlf = 0;
        this.cb = cb;
      }
      reset() {
        this.header = /* @__PURE__ */ Object.create(null);
        this.pairCount = 0;
        this.byteCount = 0;
        this.state = HPARSER_NAME;
        this.name = "";
        this.value = "";
        this.crlf = 0;
      }
      push(chunk, pos, end) {
        let start = pos;
        while (pos < end) {
          switch (this.state) {
            case HPARSER_NAME: {
              let done = false;
              for (; pos < end; ++pos) {
                if (this.byteCount === MAX_HEADER_SIZE)
                  return -1;
                ++this.byteCount;
                const code = chunk[pos];
                if (TOKEN[code] !== 1) {
                  if (code !== 58)
                    return -1;
                  this.name += chunk.latin1Slice(start, pos);
                  if (this.name.length === 0)
                    return -1;
                  ++pos;
                  done = true;
                  this.state = HPARSER_PRE_OWS;
                  break;
                }
              }
              if (!done) {
                this.name += chunk.latin1Slice(start, pos);
                break;
              }
            }
            case HPARSER_PRE_OWS: {
              let done = false;
              for (; pos < end; ++pos) {
                if (this.byteCount === MAX_HEADER_SIZE)
                  return -1;
                ++this.byteCount;
                const code = chunk[pos];
                if (code !== 32 && code !== 9) {
                  start = pos;
                  done = true;
                  this.state = HPARSER_VALUE;
                  break;
                }
              }
              if (!done)
                break;
            }
            case HPARSER_VALUE:
              switch (this.crlf) {
                case 0:
                  for (; pos < end; ++pos) {
                    if (this.byteCount === MAX_HEADER_SIZE)
                      return -1;
                    ++this.byteCount;
                    const code = chunk[pos];
                    if (FIELD_VCHAR[code] !== 1) {
                      if (code !== 13)
                        return -1;
                      ++this.crlf;
                      break;
                    }
                  }
                  this.value += chunk.latin1Slice(start, pos++);
                  break;
                case 1:
                  if (this.byteCount === MAX_HEADER_SIZE)
                    return -1;
                  ++this.byteCount;
                  if (chunk[pos++] !== 10)
                    return -1;
                  ++this.crlf;
                  break;
                case 2: {
                  if (this.byteCount === MAX_HEADER_SIZE)
                    return -1;
                  ++this.byteCount;
                  const code = chunk[pos];
                  if (code === 32 || code === 9) {
                    start = pos;
                    this.crlf = 0;
                  } else {
                    if (++this.pairCount < MAX_HEADER_PAIRS) {
                      this.name = this.name.toLowerCase();
                      if (this.header[this.name] === void 0)
                        this.header[this.name] = [this.value];
                      else
                        this.header[this.name].push(this.value);
                    }
                    if (code === 13) {
                      ++this.crlf;
                      ++pos;
                    } else {
                      start = pos;
                      this.crlf = 0;
                      this.state = HPARSER_NAME;
                      this.name = "";
                      this.value = "";
                    }
                  }
                  break;
                }
                case 3: {
                  if (this.byteCount === MAX_HEADER_SIZE)
                    return -1;
                  ++this.byteCount;
                  if (chunk[pos++] !== 10)
                    return -1;
                  const header = this.header;
                  this.reset();
                  this.cb(header);
                  return pos;
                }
              }
              break;
          }
        }
        return pos;
      }
    };
    var FileStream = class extends Readable {
      constructor(opts, owner) {
        super(opts);
        this.truncated = false;
        this._readcb = null;
        this.once("end", () => {
          this._read();
          if (--owner._fileEndsLeft === 0 && owner._finalcb) {
            const cb = owner._finalcb;
            owner._finalcb = null;
            process.nextTick(cb);
          }
        });
      }
      _read(n) {
        const cb = this._readcb;
        if (cb) {
          this._readcb = null;
          cb();
        }
      }
    };
    var ignoreData = {
      push: (chunk, pos) => {
      },
      destroy: () => {
      }
    };
    function callAndUnsetCb(self, err) {
      const cb = self._writecb;
      self._writecb = null;
      if (err)
        self.destroy(err);
      else if (cb)
        cb();
    }
    function nullDecoder(val, hint) {
      return val;
    }
    var Multipart = class extends Writable {
      constructor(cfg) {
        const streamOpts = {
          autoDestroy: true,
          emitClose: true,
          highWaterMark: typeof cfg.highWaterMark === "number" ? cfg.highWaterMark : void 0
        };
        super(streamOpts);
        if (!cfg.conType.params || typeof cfg.conType.params.boundary !== "string")
          throw new Error("Multipart: Boundary not found");
        const boundary = cfg.conType.params.boundary;
        const paramDecoder = typeof cfg.defParamCharset === "string" && cfg.defParamCharset ? getDecoder(cfg.defParamCharset) : nullDecoder;
        const defCharset = cfg.defCharset || "utf8";
        const preservePath = cfg.preservePath;
        const fileOpts = {
          autoDestroy: true,
          emitClose: true,
          highWaterMark: typeof cfg.fileHwm === "number" ? cfg.fileHwm : void 0
        };
        const limits = cfg.limits;
        const fieldSizeLimit = limits && typeof limits.fieldSize === "number" ? limits.fieldSize : 1 * 1024 * 1024;
        const fileSizeLimit = limits && typeof limits.fileSize === "number" ? limits.fileSize : Infinity;
        const filesLimit = limits && typeof limits.files === "number" ? limits.files : Infinity;
        const fieldsLimit = limits && typeof limits.fields === "number" ? limits.fields : Infinity;
        const partsLimit = limits && typeof limits.parts === "number" ? limits.parts : Infinity;
        let parts = -1;
        let fields = 0;
        let files = 0;
        let skipPart = false;
        this._fileEndsLeft = 0;
        this._fileStream = void 0;
        this._complete = false;
        let fileSize = 0;
        let field;
        let fieldSize = 0;
        let partCharset;
        let partEncoding;
        let partType;
        let partName;
        let partTruncated = false;
        let hitFilesLimit = false;
        let hitFieldsLimit = false;
        this._hparser = null;
        const hparser = new HeaderParser((header) => {
          this._hparser = null;
          skipPart = false;
          partType = "text/plain";
          partCharset = defCharset;
          partEncoding = "7bit";
          partName = void 0;
          partTruncated = false;
          let filename;
          if (!header["content-disposition"]) {
            skipPart = true;
            return;
          }
          const disp = parseDisposition(
            header["content-disposition"][0],
            paramDecoder
          );
          if (!disp || disp.type !== "form-data") {
            skipPart = true;
            return;
          }
          if (disp.params) {
            if (disp.params.name)
              partName = disp.params.name;
            if (disp.params["filename*"])
              filename = disp.params["filename*"];
            else if (disp.params.filename)
              filename = disp.params.filename;
            if (filename !== void 0 && !preservePath)
              filename = basename(filename);
          }
          if (header["content-type"]) {
            const conType = parseContentType(header["content-type"][0]);
            if (conType) {
              partType = `${conType.type}/${conType.subtype}`;
              if (conType.params && typeof conType.params.charset === "string")
                partCharset = conType.params.charset.toLowerCase();
            }
          }
          if (header["content-transfer-encoding"])
            partEncoding = header["content-transfer-encoding"][0].toLowerCase();
          if (partType === "application/octet-stream" || filename !== void 0) {
            if (files === filesLimit) {
              if (!hitFilesLimit) {
                hitFilesLimit = true;
                this.emit("filesLimit");
              }
              skipPart = true;
              return;
            }
            ++files;
            if (this.listenerCount("file") === 0) {
              skipPart = true;
              return;
            }
            fileSize = 0;
            this._fileStream = new FileStream(fileOpts, this);
            ++this._fileEndsLeft;
            this.emit(
              "file",
              partName,
              this._fileStream,
              {
                filename,
                encoding: partEncoding,
                mimeType: partType
              }
            );
          } else {
            if (fields === fieldsLimit) {
              if (!hitFieldsLimit) {
                hitFieldsLimit = true;
                this.emit("fieldsLimit");
              }
              skipPart = true;
              return;
            }
            ++fields;
            if (this.listenerCount("field") === 0) {
              skipPart = true;
              return;
            }
            field = [];
            fieldSize = 0;
          }
        });
        let matchPostBoundary = 0;
        const ssCb = (isMatch, data, start, end, isDataSafe) => {
          retrydata:
            while (data) {
              if (this._hparser !== null) {
                const ret = this._hparser.push(data, start, end);
                if (ret === -1) {
                  this._hparser = null;
                  hparser.reset();
                  this.emit("error", new Error("Malformed part header"));
                  break;
                }
                start = ret;
              }
              if (start === end)
                break;
              if (matchPostBoundary !== 0) {
                if (matchPostBoundary === 1) {
                  switch (data[start]) {
                    case 45:
                      matchPostBoundary = 2;
                      ++start;
                      break;
                    case 13:
                      matchPostBoundary = 3;
                      ++start;
                      break;
                    default:
                      matchPostBoundary = 0;
                  }
                  if (start === end)
                    return;
                }
                if (matchPostBoundary === 2) {
                  matchPostBoundary = 0;
                  if (data[start] === 45) {
                    this._complete = true;
                    this._bparser = ignoreData;
                    return;
                  }
                  const writecb = this._writecb;
                  this._writecb = noop;
                  ssCb(false, BUF_DASH, 0, 1, false);
                  this._writecb = writecb;
                } else if (matchPostBoundary === 3) {
                  matchPostBoundary = 0;
                  if (data[start] === 10) {
                    ++start;
                    if (parts >= partsLimit)
                      break;
                    this._hparser = hparser;
                    if (start === end)
                      break;
                    continue retrydata;
                  } else {
                    const writecb = this._writecb;
                    this._writecb = noop;
                    ssCb(false, BUF_CR, 0, 1, false);
                    this._writecb = writecb;
                  }
                }
              }
              if (!skipPart) {
                if (this._fileStream) {
                  let chunk;
                  const actualLen = Math.min(end - start, fileSizeLimit - fileSize);
                  if (!isDataSafe) {
                    chunk = Buffer.allocUnsafe(actualLen);
                    data.copy(chunk, 0, start, start + actualLen);
                  } else {
                    chunk = data.slice(start, start + actualLen);
                  }
                  fileSize += chunk.length;
                  if (fileSize === fileSizeLimit) {
                    if (chunk.length > 0)
                      this._fileStream.push(chunk);
                    this._fileStream.emit("limit");
                    this._fileStream.truncated = true;
                    skipPart = true;
                  } else if (!this._fileStream.push(chunk)) {
                    if (this._writecb)
                      this._fileStream._readcb = this._writecb;
                    this._writecb = null;
                  }
                } else if (field !== void 0) {
                  let chunk;
                  const actualLen = Math.min(
                    end - start,
                    fieldSizeLimit - fieldSize
                  );
                  if (!isDataSafe) {
                    chunk = Buffer.allocUnsafe(actualLen);
                    data.copy(chunk, 0, start, start + actualLen);
                  } else {
                    chunk = data.slice(start, start + actualLen);
                  }
                  fieldSize += actualLen;
                  field.push(chunk);
                  if (fieldSize === fieldSizeLimit) {
                    skipPart = true;
                    partTruncated = true;
                  }
                }
              }
              break;
            }
          if (isMatch) {
            matchPostBoundary = 1;
            if (this._fileStream) {
              this._fileStream.push(null);
              this._fileStream = null;
            } else if (field !== void 0) {
              let data2;
              switch (field.length) {
                case 0:
                  data2 = "";
                  break;
                case 1:
                  data2 = convertToUTF8(field[0], partCharset, 0);
                  break;
                default:
                  data2 = convertToUTF8(
                    Buffer.concat(field, fieldSize),
                    partCharset,
                    0
                  );
              }
              field = void 0;
              fieldSize = 0;
              this.emit(
                "field",
                partName,
                data2,
                {
                  nameTruncated: false,
                  valueTruncated: partTruncated,
                  encoding: partEncoding,
                  mimeType: partType
                }
              );
            }
            if (++parts === partsLimit)
              this.emit("partsLimit");
          }
        };
        this._bparser = new StreamSearch(`\r
--${boundary}`, ssCb);
        this._writecb = null;
        this._finalcb = null;
        this.write(BUF_CRLF);
      }
      static detect(conType) {
        return conType.type === "multipart" && conType.subtype === "form-data";
      }
      _write(chunk, enc, cb) {
        this._writecb = cb;
        this._bparser.push(chunk, 0);
        if (this._writecb)
          callAndUnsetCb(this);
      }
      _destroy(err, cb) {
        this._hparser = null;
        this._bparser = ignoreData;
        if (!err)
          err = checkEndState(this);
        const fileStream = this._fileStream;
        if (fileStream) {
          this._fileStream = null;
          fileStream.destroy(err);
        }
        cb(err);
      }
      _final(cb) {
        this._bparser.destroy();
        if (!this._complete)
          return cb(new Error("Unexpected end of form"));
        if (this._fileEndsLeft)
          this._finalcb = finalcb.bind(null, this, cb);
        else
          finalcb(this, cb);
      }
    };
    function finalcb(self, cb, err) {
      if (err)
        return cb(err);
      err = checkEndState(self);
      cb(err);
    }
    function checkEndState(self) {
      if (self._hparser)
        return new Error("Malformed part header");
      const fileStream = self._fileStream;
      if (fileStream) {
        self._fileStream = null;
        fileStream.destroy(new Error("Unexpected end of file"));
      }
      if (!self._complete)
        return new Error("Unexpected end of form");
    }
    var TOKEN = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ];
    var FIELD_VCHAR = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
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
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ];
    module.exports = Multipart;
  }
});

// node_modules/busboy/lib/types/urlencoded.js
var require_urlencoded = __commonJS({
  "node_modules/busboy/lib/types/urlencoded.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var { getDecoder } = require_utils();
    var URLEncoded = class extends Writable {
      constructor(cfg) {
        const streamOpts = {
          autoDestroy: true,
          emitClose: true,
          highWaterMark: typeof cfg.highWaterMark === "number" ? cfg.highWaterMark : void 0
        };
        super(streamOpts);
        let charset = cfg.defCharset || "utf8";
        if (cfg.conType.params && typeof cfg.conType.params.charset === "string")
          charset = cfg.conType.params.charset;
        this.charset = charset;
        const limits = cfg.limits;
        this.fieldSizeLimit = limits && typeof limits.fieldSize === "number" ? limits.fieldSize : 1 * 1024 * 1024;
        this.fieldsLimit = limits && typeof limits.fields === "number" ? limits.fields : Infinity;
        this.fieldNameSizeLimit = limits && typeof limits.fieldNameSize === "number" ? limits.fieldNameSize : 100;
        this._inKey = true;
        this._keyTrunc = false;
        this._valTrunc = false;
        this._bytesKey = 0;
        this._bytesVal = 0;
        this._fields = 0;
        this._key = "";
        this._val = "";
        this._byte = -2;
        this._lastPos = 0;
        this._encode = 0;
        this._decoder = getDecoder(charset);
      }
      static detect(conType) {
        return conType.type === "application" && conType.subtype === "x-www-form-urlencoded";
      }
      _write(chunk, enc, cb) {
        if (this._fields >= this.fieldsLimit)
          return cb();
        let i = 0;
        const len = chunk.length;
        this._lastPos = 0;
        if (this._byte !== -2) {
          i = readPctEnc(this, chunk, i, len);
          if (i === -1)
            return cb(new Error("Malformed urlencoded form"));
          if (i >= len)
            return cb();
          if (this._inKey)
            ++this._bytesKey;
          else
            ++this._bytesVal;
        }
        main:
          while (i < len) {
            if (this._inKey) {
              i = skipKeyBytes(this, chunk, i, len);
              while (i < len) {
                switch (chunk[i]) {
                  case 61:
                    if (this._lastPos < i)
                      this._key += chunk.latin1Slice(this._lastPos, i);
                    this._lastPos = ++i;
                    this._key = this._decoder(this._key, this._encode);
                    this._encode = 0;
                    this._inKey = false;
                    continue main;
                  case 38:
                    if (this._lastPos < i)
                      this._key += chunk.latin1Slice(this._lastPos, i);
                    this._lastPos = ++i;
                    this._key = this._decoder(this._key, this._encode);
                    this._encode = 0;
                    if (this._bytesKey > 0) {
                      this.emit(
                        "field",
                        this._key,
                        "",
                        {
                          nameTruncated: this._keyTrunc,
                          valueTruncated: false,
                          encoding: this.charset,
                          mimeType: "text/plain"
                        }
                      );
                    }
                    this._key = "";
                    this._val = "";
                    this._keyTrunc = false;
                    this._valTrunc = false;
                    this._bytesKey = 0;
                    this._bytesVal = 0;
                    if (++this._fields >= this.fieldsLimit) {
                      this.emit("fieldsLimit");
                      return cb();
                    }
                    continue;
                  case 43:
                    if (this._lastPos < i)
                      this._key += chunk.latin1Slice(this._lastPos, i);
                    this._key += " ";
                    this._lastPos = i + 1;
                    break;
                  case 37:
                    if (this._encode === 0)
                      this._encode = 1;
                    if (this._lastPos < i)
                      this._key += chunk.latin1Slice(this._lastPos, i);
                    this._lastPos = i + 1;
                    this._byte = -1;
                    i = readPctEnc(this, chunk, i + 1, len);
                    if (i === -1)
                      return cb(new Error("Malformed urlencoded form"));
                    if (i >= len)
                      return cb();
                    ++this._bytesKey;
                    i = skipKeyBytes(this, chunk, i, len);
                    continue;
                }
                ++i;
                ++this._bytesKey;
                i = skipKeyBytes(this, chunk, i, len);
              }
              if (this._lastPos < i)
                this._key += chunk.latin1Slice(this._lastPos, i);
            } else {
              i = skipValBytes(this, chunk, i, len);
              while (i < len) {
                switch (chunk[i]) {
                  case 38:
                    if (this._lastPos < i)
                      this._val += chunk.latin1Slice(this._lastPos, i);
                    this._lastPos = ++i;
                    this._inKey = true;
                    this._val = this._decoder(this._val, this._encode);
                    this._encode = 0;
                    if (this._bytesKey > 0 || this._bytesVal > 0) {
                      this.emit(
                        "field",
                        this._key,
                        this._val,
                        {
                          nameTruncated: this._keyTrunc,
                          valueTruncated: this._valTrunc,
                          encoding: this.charset,
                          mimeType: "text/plain"
                        }
                      );
                    }
                    this._key = "";
                    this._val = "";
                    this._keyTrunc = false;
                    this._valTrunc = false;
                    this._bytesKey = 0;
                    this._bytesVal = 0;
                    if (++this._fields >= this.fieldsLimit) {
                      this.emit("fieldsLimit");
                      return cb();
                    }
                    continue main;
                  case 43:
                    if (this._lastPos < i)
                      this._val += chunk.latin1Slice(this._lastPos, i);
                    this._val += " ";
                    this._lastPos = i + 1;
                    break;
                  case 37:
                    if (this._encode === 0)
                      this._encode = 1;
                    if (this._lastPos < i)
                      this._val += chunk.latin1Slice(this._lastPos, i);
                    this._lastPos = i + 1;
                    this._byte = -1;
                    i = readPctEnc(this, chunk, i + 1, len);
                    if (i === -1)
                      return cb(new Error("Malformed urlencoded form"));
                    if (i >= len)
                      return cb();
                    ++this._bytesVal;
                    i = skipValBytes(this, chunk, i, len);
                    continue;
                }
                ++i;
                ++this._bytesVal;
                i = skipValBytes(this, chunk, i, len);
              }
              if (this._lastPos < i)
                this._val += chunk.latin1Slice(this._lastPos, i);
            }
          }
        cb();
      }
      _final(cb) {
        if (this._byte !== -2)
          return cb(new Error("Malformed urlencoded form"));
        if (!this._inKey || this._bytesKey > 0 || this._bytesVal > 0) {
          if (this._inKey)
            this._key = this._decoder(this._key, this._encode);
          else
            this._val = this._decoder(this._val, this._encode);
          this.emit(
            "field",
            this._key,
            this._val,
            {
              nameTruncated: this._keyTrunc,
              valueTruncated: this._valTrunc,
              encoding: this.charset,
              mimeType: "text/plain"
            }
          );
        }
        cb();
      }
    };
    function readPctEnc(self, chunk, pos, len) {
      if (pos >= len)
        return len;
      if (self._byte === -1) {
        const hexUpper = HEX_VALUES[chunk[pos++]];
        if (hexUpper === -1)
          return -1;
        if (hexUpper >= 8)
          self._encode = 2;
        if (pos < len) {
          const hexLower = HEX_VALUES[chunk[pos++]];
          if (hexLower === -1)
            return -1;
          if (self._inKey)
            self._key += String.fromCharCode((hexUpper << 4) + hexLower);
          else
            self._val += String.fromCharCode((hexUpper << 4) + hexLower);
          self._byte = -2;
          self._lastPos = pos;
        } else {
          self._byte = hexUpper;
        }
      } else {
        const hexLower = HEX_VALUES[chunk[pos++]];
        if (hexLower === -1)
          return -1;
        if (self._inKey)
          self._key += String.fromCharCode((self._byte << 4) + hexLower);
        else
          self._val += String.fromCharCode((self._byte << 4) + hexLower);
        self._byte = -2;
        self._lastPos = pos;
      }
      return pos;
    }
    function skipKeyBytes(self, chunk, pos, len) {
      if (self._bytesKey > self.fieldNameSizeLimit) {
        if (!self._keyTrunc) {
          if (self._lastPos < pos)
            self._key += chunk.latin1Slice(self._lastPos, pos - 1);
        }
        self._keyTrunc = true;
        for (; pos < len; ++pos) {
          const code = chunk[pos];
          if (code === 61 || code === 38)
            break;
          ++self._bytesKey;
        }
        self._lastPos = pos;
      }
      return pos;
    }
    function skipValBytes(self, chunk, pos, len) {
      if (self._bytesVal > self.fieldSizeLimit) {
        if (!self._valTrunc) {
          if (self._lastPos < pos)
            self._val += chunk.latin1Slice(self._lastPos, pos - 1);
        }
        self._valTrunc = true;
        for (; pos < len; ++pos) {
          if (chunk[pos] === 38)
            break;
          ++self._bytesVal;
        }
        self._lastPos = pos;
      }
      return pos;
    }
    var HEX_VALUES = [
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      10,
      11,
      12,
      13,
      14,
      15,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      10,
      11,
      12,
      13,
      14,
      15,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1,
      -1
    ];
    module.exports = URLEncoded;
  }
});

// node_modules/busboy/lib/index.js
var require_lib = __commonJS({
  "node_modules/busboy/lib/index.js"(exports, module) {
    "use strict";
    var { parseContentType } = require_utils();
    function getInstance(cfg) {
      const headers = cfg.headers;
      const conType = parseContentType(headers["content-type"]);
      if (!conType)
        throw new Error("Malformed content type");
      for (const type of TYPES) {
        const matched = type.detect(conType);
        if (!matched)
          continue;
        const instanceCfg = {
          limits: cfg.limits,
          headers,
          conType,
          highWaterMark: void 0,
          fileHwm: void 0,
          defCharset: void 0,
          defParamCharset: void 0,
          preservePath: false
        };
        if (cfg.highWaterMark)
          instanceCfg.highWaterMark = cfg.highWaterMark;
        if (cfg.fileHwm)
          instanceCfg.fileHwm = cfg.fileHwm;
        instanceCfg.defCharset = cfg.defCharset;
        instanceCfg.defParamCharset = cfg.defParamCharset;
        instanceCfg.preservePath = cfg.preservePath;
        return new type(instanceCfg);
      }
      throw new Error(`Unsupported content type: ${headers["content-type"]}`);
    }
    var TYPES = [
      require_multipart(),
      require_urlencoded()
    ].filter(function(typemod) {
      return typeof typemod.detect === "function";
    });
    module.exports = (cfg) => {
      if (typeof cfg !== "object" || cfg === null)
        cfg = {};
      if (typeof cfg.headers !== "object" || cfg.headers === null || typeof cfg.headers["content-type"] !== "string") {
        throw new Error("Missing Content-Type");
      }
      return getInstance(cfg);
    };
  }
});

// node_modules/append-field/lib/parse-path.js
var require_parse_path = __commonJS({
  "node_modules/append-field/lib/parse-path.js"(exports, module) {
    var reFirstKey = /^[^\[]*/;
    var reDigitPath = /^\[(\d+)\]/;
    var reNormalPath = /^\[([^\]]+)\]/;
    function parsePath(key) {
      function failure() {
        return [{ type: "object", key, last: true }];
      }
      var firstKey = reFirstKey.exec(key)[0];
      if (!firstKey) return failure();
      var len = key.length;
      var pos = firstKey.length;
      var tail = { type: "object", key: firstKey };
      var steps = [tail];
      while (pos < len) {
        var m;
        if (key[pos] === "[" && key[pos + 1] === "]") {
          pos += 2;
          tail.append = true;
          if (pos !== len) return failure();
          continue;
        }
        m = reDigitPath.exec(key.substring(pos));
        if (m !== null) {
          pos += m[0].length;
          tail.nextType = "array";
          tail = { type: "array", key: parseInt(m[1], 10) };
          steps.push(tail);
          continue;
        }
        m = reNormalPath.exec(key.substring(pos));
        if (m !== null) {
          pos += m[0].length;
          tail.nextType = "object";
          tail = { type: "object", key: m[1] };
          steps.push(tail);
          continue;
        }
        return failure();
      }
      tail.last = true;
      return steps;
    }
    module.exports = parsePath;
  }
});

// node_modules/append-field/lib/set-value.js
var require_set_value = __commonJS({
  "node_modules/append-field/lib/set-value.js"(exports, module) {
    function valueType(value) {
      if (value === void 0) return "undefined";
      if (Array.isArray(value)) return "array";
      if (typeof value === "object") return "object";
      return "scalar";
    }
    function setLastValue(context, step, currentValue, entryValue) {
      switch (valueType(currentValue)) {
        case "undefined":
          if (step.append) {
            context[step.key] = [entryValue];
          } else {
            context[step.key] = entryValue;
          }
          break;
        case "array":
          context[step.key].push(entryValue);
          break;
        case "object":
          return setLastValue(currentValue, { type: "object", key: "", last: true }, currentValue[""], entryValue);
        case "scalar":
          context[step.key] = [context[step.key], entryValue];
          break;
      }
      return context;
    }
    function setValue(context, step, currentValue, entryValue) {
      if (step.last) return setLastValue(context, step, currentValue, entryValue);
      var obj;
      switch (valueType(currentValue)) {
        case "undefined":
          if (step.nextType === "array") {
            context[step.key] = [];
          } else {
            context[step.key] = /* @__PURE__ */ Object.create(null);
          }
          return context[step.key];
        case "object":
          return context[step.key];
        case "array":
          if (step.nextType === "array") {
            return currentValue;
          }
          obj = /* @__PURE__ */ Object.create(null);
          context[step.key] = obj;
          currentValue.forEach(function(item, i) {
            if (item !== void 0) obj["" + i] = item;
          });
          return obj;
        case "scalar":
          obj = /* @__PURE__ */ Object.create(null);
          obj[""] = currentValue;
          context[step.key] = obj;
          return obj;
      }
    }
    module.exports = setValue;
  }
});

// node_modules/append-field/index.js
var require_append_field = __commonJS({
  "node_modules/append-field/index.js"(exports, module) {
    var parsePath = require_parse_path();
    var setValue = require_set_value();
    function appendField(store, key, value) {
      var steps = parsePath(key);
      steps.reduce(function(context, step) {
        return setValue(context, step, context[step.key], value);
      }, store);
    }
    module.exports = appendField;
  }
});

// node_modules/multer/lib/counter.js
var require_counter = __commonJS({
  "node_modules/multer/lib/counter.js"(exports, module) {
    var EventEmitter = __require("events").EventEmitter;
    function Counter() {
      EventEmitter.call(this);
      this.value = 0;
    }
    Counter.prototype = Object.create(EventEmitter.prototype);
    Counter.prototype.increment = function increment() {
      this.value++;
    };
    Counter.prototype.decrement = function decrement() {
      if (--this.value === 0) this.emit("zero");
    };
    Counter.prototype.isZero = function isZero() {
      return this.value === 0;
    };
    Counter.prototype.onceZero = function onceZero(fn) {
      if (this.isZero()) return fn();
      this.once("zero", fn);
    };
    module.exports = Counter;
  }
});

// node_modules/multer/lib/multer-error.js
var require_multer_error = __commonJS({
  "node_modules/multer/lib/multer-error.js"(exports, module) {
    var util = __require("util");
    var errorMessages = {
      LIMIT_PART_COUNT: "Too many parts",
      LIMIT_FILE_SIZE: "File too large",
      LIMIT_FILE_COUNT: "Too many files",
      LIMIT_FIELD_KEY: "Field name too long",
      LIMIT_FIELD_VALUE: "Field value too long",
      LIMIT_FIELD_COUNT: "Too many fields",
      LIMIT_UNEXPECTED_FILE: "Unexpected file field",
      MISSING_FIELD_NAME: "Field name missing",
      LIMIT_FIELD_NESTING: "Field name nesting too deep",
      LIMIT_FIELD_ARRAY_INDEX: "Field name array index too large",
      STREAM_DESTROYED: "File stream was destroyed",
      INVALID_FIELD_NAME: "Invalid field name"
    };
    function MulterError(code, field, filename) {
      Error.captureStackTrace(this, this.constructor);
      this.name = this.constructor.name;
      this.message = errorMessages[code] || `Unknown error: ${code}`;
      this.code = code;
      if (field) this.field = field;
      if (filename) this.filename = filename;
    }
    util.inherits(MulterError, Error);
    module.exports = MulterError;
  }
});

// node_modules/multer/lib/file-appender.js
var require_file_appender = __commonJS({
  "node_modules/multer/lib/file-appender.js"(exports, module) {
    function arrayRemove(arr, item) {
      var idx = arr.indexOf(item);
      if (~idx) arr.splice(idx, 1);
    }
    function FileAppender(strategy, req) {
      this.strategy = strategy;
      this.req = req;
      switch (strategy) {
        case "NONE":
          break;
        case "VALUE":
          break;
        case "ARRAY":
          req.files = [];
          break;
        case "OBJECT":
          req.files = /* @__PURE__ */ Object.create(null);
          break;
        default:
          throw new Error("Unknown file strategy: " + strategy);
      }
    }
    FileAppender.prototype.insertPlaceholder = function(file) {
      var placeholder = {
        fieldname: file.fieldname
      };
      switch (this.strategy) {
        case "NONE":
          break;
        case "VALUE":
          break;
        case "ARRAY":
          this.req.files.push(placeholder);
          break;
        case "OBJECT":
          if (this.req.files[file.fieldname]) {
            this.req.files[file.fieldname].push(placeholder);
          } else {
            this.req.files[file.fieldname] = [placeholder];
          }
          break;
      }
      return placeholder;
    };
    FileAppender.prototype.removePlaceholder = function(placeholder) {
      switch (this.strategy) {
        case "NONE":
          break;
        case "VALUE":
          break;
        case "ARRAY":
          arrayRemove(this.req.files, placeholder);
          break;
        case "OBJECT": {
          var files = this.req.files[placeholder.fieldname];
          if (!files) break;
          arrayRemove(files, placeholder);
          if (files.length === 0) delete this.req.files[placeholder.fieldname];
          break;
        }
      }
    };
    FileAppender.prototype.replacePlaceholder = function(placeholder, file) {
      if (this.strategy === "VALUE") {
        this.req.file = file;
        return;
      }
      delete placeholder.fieldname;
      Object.assign(placeholder, file);
    };
    module.exports = FileAppender;
  }
});

// node_modules/multer/lib/remove-uploaded-files.js
var require_remove_uploaded_files = __commonJS({
  "node_modules/multer/lib/remove-uploaded-files.js"(exports, module) {
    function removeUploadedFiles(uploadedFiles, remove, cb) {
      var length = uploadedFiles.length;
      var errors = [];
      if (length === 0) return cb(null, errors);
      function handleFile(idx) {
        var file = uploadedFiles[idx];
        remove(file, function(err) {
          if (err) {
            err.file = file;
            err.field = file.fieldname;
            errors.push(err);
          }
          if (idx < length - 1) {
            setImmediate(function() {
              handleFile(idx + 1);
            });
          } else {
            cb(null, errors);
          }
        });
      }
      handleFile(0);
    }
    module.exports = removeUploadedFiles;
  }
});

// node_modules/multer/lib/validate-limits.js
var require_validate_limits = __commonJS({
  "node_modules/multer/lib/validate-limits.js"(exports, module) {
    function validateLimits(limits) {
      Object.keys(limits).forEach(function(key) {
        var value = limits[key];
        if (value == null) return;
        if (Number.isInteger(value) && value >= 0 || value === Infinity) return;
        throw new TypeError("Expected limits." + key + " to be a non-negative integer or Infinity");
      });
    }
    module.exports = validateLimits;
  }
});

// node_modules/multer/lib/make-middleware.js
var require_make_middleware = __commonJS({
  "node_modules/multer/lib/make-middleware.js"(exports, module) {
    var is = require_type_is();
    var AsyncResource = __require("async_hooks").AsyncResource;
    var Busboy = require_lib();
    var appendField = require_append_field();
    var Counter = require_counter();
    var MulterError = require_multer_error();
    var FileAppender = require_file_appender();
    var removeUploadedFiles = require_remove_uploaded_files();
    var validateLimits = require_validate_limits();
    var DEFAULT_FIELD_SIZE = 1024 * 1024;
    function exceedsArrayIndexLimit(fieldname, limit) {
      if (!/^[^[]+(?:\[[^\]]+\])*(?:\[\])?$/.test(fieldname)) return false;
      var pattern = /\[(\d+)\]/g;
      var match;
      while ((match = pattern.exec(fieldname)) !== null) {
        if (Number(match[1]) > limit) return true;
      }
      return false;
    }
    function drainStream(stream) {
      stream.on("readable", () => {
        while (stream.read() !== null) {
        }
      });
    }
    function decodeFormDataName(str) {
      return str.replace(/%0A|%0D|%22/gi, function(match) {
        switch (match.toUpperCase()) {
          case "%0A":
            return "\n";
          case "%0D":
            return "\r";
          default:
            return '"';
        }
      });
    }
    function defaultStreamHandler(req, busboy) {
      req.pipe(busboy);
    }
    function makeMiddleware(setup) {
      return function multerMiddleware(req, res, next) {
        var resource = new AsyncResource("multer");
        var originalNext = next;
        next = function(err) {
          resource.runInAsyncScope(originalNext, null, err);
        };
        if (!is(req, ["multipart"])) return next();
        var options = setup();
        var limits = options.limits;
        if (typeof limits === "function") {
          try {
            limits = limits(req);
            if (limits) validateLimits(limits);
          } catch (err) {
            return next(err);
          }
        }
        var busboyLimits = {};
        var key;
        for (key in limits) {
          busboyLimits[key] = limits[key];
        }
        var fieldSize = limits && typeof limits.fieldSize === "number" ? limits.fieldSize : DEFAULT_FIELD_SIZE;
        if (isFinite(fieldSize)) {
          busboyLimits.fieldSize = fieldSize + 1;
        }
        if (limits && typeof limits.fileSize === "number" && isFinite(limits.fileSize)) {
          busboyLimits.fileSize = limits.fileSize + 1;
        }
        if (limits && typeof limits.parts === "number" && isFinite(limits.parts)) {
          busboyLimits.parts = limits.parts + 1;
        }
        var storage = options.storage;
        var fileFilter = options.fileFilter;
        var fileStrategy = options.fileStrategy;
        var preservePath = options.preservePath;
        var defParamCharset = options.defParamCharset;
        var defCharset = options.defCharset;
        var highWaterMark = options.highWaterMark;
        var fileHwm = options.fileHwm;
        var streamHandler = options.streamHandler || defaultStreamHandler;
        req.body = /* @__PURE__ */ Object.create(null);
        var busboy;
        var appender = null;
        var isDone = false;
        var readFinished = false;
        var errorOccured = false;
        var abortCleanupDone = false;
        var abortRemovedFiles = /* @__PURE__ */ new Set();
        var pendingWrites = new Counter();
        var uploadedFiles = [];
        var pendingFiles = [];
        function done(err) {
          var called = false;
          function onFinished() {
            if (called) return;
            called = true;
            next(err);
          }
          if (isDone) return;
          isDone = true;
          if (busboy) {
            req.unpipe(busboy);
            setImmediate(() => {
              busboy.removeAllListeners();
              busboy.on("error", function() {
              });
            });
          }
          drainStream(req);
          req.resume();
          if (err && req.readable && !req.destroyed) {
            req.once("end", onFinished);
            req.once("error", onFinished);
            req.once("close", onFinished);
            return;
          }
          next(err);
        }
        function indicateDone() {
          if (readFinished && pendingWrites.isZero() && !errorOccured) done();
        }
        function abortWithError(uploadError, skipPendingWait) {
          if (errorOccured) return;
          errorOccured = true;
          function finishAbort() {
            abortCleanupDone = true;
            function remove(file, cb) {
              storage._removeFile(req, file, cb);
            }
            var pendingToRemove = pendingFiles.filter(function(f) {
              return f.path;
            });
            pendingToRemove.forEach(function(f) {
              abortRemovedFiles.add(f);
            });
            var filesToRemove = uploadedFiles.concat(pendingToRemove);
            pendingFiles = [];
            removeUploadedFiles(filesToRemove, remove, function(err, storageErrors) {
              if (err) return done(err);
              uploadError.storageErrors = storageErrors;
              done(uploadError);
            });
          }
          if (skipPendingWait) {
            finishAbort();
          } else {
            pendingWrites.onceZero(finishAbort);
          }
        }
        function abortWithCode(code, optionalField, optionalFilename) {
          abortWithError(new MulterError(code, optionalField, optionalFilename));
        }
        function handleRequestFailure(err) {
          if (isDone) return;
          if (busboy) {
            req.unpipe(busboy);
            busboy.destroy(err);
          }
          abortWithError(err, true);
        }
        req.on("error", function(err) {
          handleRequestFailure(err || new Error("Request error"));
        });
        req.on("aborted", function() {
          handleRequestFailure(new Error("Request aborted"));
        });
        req.on("close", function() {
          if (req.readableEnded) return;
          handleRequestFailure(new Error("Request closed"));
        });
        try {
          busboy = Busboy({
            headers: req.headers,
            limits: busboyLimits,
            preservePath,
            defParamCharset,
            defCharset,
            highWaterMark,
            fileHwm
          });
        } catch (err) {
          return next(err);
        }
        appender = new FileAppender(fileStrategy, req);
        busboy.on("field", function(fieldname, value, { nameTruncated, valueTruncated }) {
          if (fieldname == null) return abortWithCode("MISSING_FIELD_NAME");
          var rawFieldname = fieldname;
          fieldname = decodeFormDataName(fieldname);
          if (nameTruncated) return abortWithCode("LIMIT_FIELD_KEY");
          if (valueTruncated) return abortWithCode("LIMIT_FIELD_VALUE", fieldname);
          if (limits && Object.prototype.hasOwnProperty.call(limits, "fieldNameSize")) {
            if (rawFieldname.length > limits.fieldNameSize) return abortWithCode("LIMIT_FIELD_KEY");
          }
          if (limits && Object.prototype.hasOwnProperty.call(limits, "fieldNestingDepth")) {
            if (fieldname.split("[").length - 1 > limits.fieldNestingDepth) return abortWithCode("LIMIT_FIELD_NESTING", fieldname);
          }
          if (limits && Object.prototype.hasOwnProperty.call(limits, "fieldArrayIndexLimit")) {
            if (exceedsArrayIndexLimit(fieldname, limits.fieldArrayIndexLimit)) {
              return abortWithCode("LIMIT_FIELD_ARRAY_INDEX", fieldname);
            }
          }
          try {
            appendField(req.body, fieldname, value);
          } catch {
            return abortWithCode("INVALID_FIELD_NAME", fieldname);
          }
        });
        busboy.on("file", function(fieldname, fileStream, { filename, encoding, mimeType }) {
          var pendingWritesIncremented = false;
          var aborting = false;
          var accepted = false;
          var fileSizeLimitReached = false;
          var originalname = filename && decodeFormDataName(filename);
          function decrementPendingWrites() {
            if (!pendingWritesIncremented) return;
            pendingWritesIncremented = false;
            pendingWrites.decrement();
          }
          fileStream.on("error", function(err) {
            decrementPendingWrites();
            abortWithError(err);
          });
          fileStream.on("limit", function() {
            fileSizeLimitReached = true;
            if (accepted) {
              aborting = true;
              abortWithCode("LIMIT_FILE_SIZE", fieldname, originalname);
            }
          });
          if (fieldname == null) return abortWithCode("MISSING_FIELD_NAME");
          var rawFieldname = fieldname;
          fieldname = decodeFormDataName(fieldname);
          if (!filename) return fileStream.resume();
          if (limits && Object.prototype.hasOwnProperty.call(limits, "fieldNameSize")) {
            if (rawFieldname.length > limits.fieldNameSize) return abortWithCode("LIMIT_FIELD_KEY");
          }
          var file = {
            fieldname,
            originalname,
            encoding,
            mimetype: mimeType
          };
          var placeholder = appender.insertPlaceholder(file);
          fileFilter(req, file, function(err, includeFile) {
            if (errorOccured) {
              appender.removePlaceholder(placeholder);
              return fileStream.resume();
            }
            if (err) {
              appender.removePlaceholder(placeholder);
              return abortWithError(err);
            }
            if (!includeFile) {
              appender.removePlaceholder(placeholder);
              return fileStream.resume();
            }
            if (fileSizeLimitReached) {
              appender.removePlaceholder(placeholder);
              return abortWithCode("LIMIT_FILE_SIZE", fieldname, originalname);
            }
            accepted = true;
            pendingWritesIncremented = true;
            pendingWrites.increment();
            Object.defineProperty(file, "stream", {
              configurable: true,
              enumerable: false,
              value: fileStream
            });
            pendingFiles.push(file);
            storage._handleFile(req, file, function(err2, info) {
              var idx = pendingFiles.indexOf(file);
              if (idx !== -1) pendingFiles.splice(idx, 1);
              if (aborting) {
                appender.removePlaceholder(placeholder);
                if (!err2) uploadedFiles.push({ ...file, ...info });
                return decrementPendingWrites();
              }
              if (err2) {
                appender.removePlaceholder(placeholder);
                decrementPendingWrites();
                return abortWithError(err2);
              }
              var fileInfo = { ...file, ...info };
              if (abortCleanupDone) {
                if (abortRemovedFiles.has(file)) {
                  appender.removePlaceholder(placeholder);
                  decrementPendingWrites();
                  return;
                }
                return storage._removeFile(req, fileInfo, function() {
                  appender.removePlaceholder(placeholder);
                  decrementPendingWrites();
                });
              }
              appender.replacePlaceholder(placeholder, fileInfo);
              uploadedFiles.push(fileInfo);
              decrementPendingWrites();
              indicateDone();
            });
          });
        });
        busboy.on("error", function(err) {
          abortWithError(err);
        });
        busboy.on("partsLimit", function() {
          abortWithCode("LIMIT_PART_COUNT");
        });
        busboy.on("filesLimit", function() {
          abortWithCode("LIMIT_FILE_COUNT");
        });
        busboy.on("fieldsLimit", function() {
          abortWithCode("LIMIT_FIELD_COUNT");
        });
        busboy.on("close", function() {
          readFinished = true;
          indicateDone();
        });
        streamHandler(req, busboy);
      };
    }
    module.exports = makeMiddleware;
  }
});

// node_modules/multer/storage/disk.js
var require_disk = __commonJS({
  "node_modules/multer/storage/disk.js"(exports, module) {
    var fs6 = __require("fs");
    var os = __require("os");
    var path3 = __require("path");
    var crypto5 = __require("crypto");
    var pipeline = __require("stream").pipeline;
    var MulterError = require_multer_error();
    var openStreams = /* @__PURE__ */ new WeakMap();
    var flushingFiles = /* @__PURE__ */ new WeakMap();
    function endFlush(file) {
      var flush = flushingFiles.get(file);
      if (!flush) return;
      flushingFiles.delete(file);
      if (flush.onClosed) flush.onClosed();
    }
    function getFilename(req, file, cb) {
      crypto5.randomBytes(16, function(err, raw) {
        cb(err, err ? void 0 : raw.toString("hex"));
      });
    }
    function getDestination(req, file, cb) {
      cb(null, os.tmpdir());
    }
    function DiskStorage(opts) {
      opts = opts || {};
      this.getFilename = opts.filename || getFilename;
      this.flush = opts.flush;
      if (typeof opts.destination === "string") {
        fs6.mkdirSync(opts.destination, { recursive: true });
        this.getDestination = function($0, $1, cb) {
          cb(null, opts.destination);
        };
      } else {
        this.getDestination = opts.destination || getDestination;
      }
    }
    DiskStorage.prototype._handleFile = function _handleFile(req, file, cb) {
      var that = this;
      that.getDestination(req, file, function(err, destination) {
        if (err) return cb(err);
        that.getFilename(req, file, function(err2, filename) {
          if (err2) return cb(err2);
          var finalPath = path3.join(destination, filename);
          if (file.stream.destroyed) return cb(new MulterError("STREAM_DESTROYED"));
          var outStream = fs6.createWriteStream(finalPath);
          file.path = finalPath;
          openStreams.set(file, outStream);
          outStream.once("close", function() {
            openStreams.delete(file);
          });
          if (that.flush) flushingFiles.set(file, {});
          pipeline(file.stream, outStream, function(err3) {
            if (err3) {
              endFlush(file);
              return cb(err3);
            }
            var done = function(err4) {
              if (err4) return cb(err4);
              cb(null, {
                destination,
                filename,
                path: finalPath,
                size: outStream.bytesWritten
              });
            };
            if (!that.flush) return done();
            fs6.open(finalPath, "r+", function(err4, fd) {
              if (err4) {
                endFlush(file);
                return done(err4);
              }
              fs6.fsync(fd, function(syncErr) {
                fs6.close(fd, function(closeErr) {
                  endFlush(file);
                  done(syncErr || closeErr);
                });
              });
            });
          });
        });
      });
    };
    DiskStorage.prototype._removeFile = function _removeFile(req, file, cb) {
      var path4 = file.path;
      delete file.destination;
      delete file.filename;
      delete file.path;
      function unlink() {
        var flush = flushingFiles.get(file);
        if (!flush) return fs6.unlink(path4, cb);
        flush.onClosed = function() {
          fs6.unlink(path4, cb);
        };
      }
      var outStream = openStreams.get(file);
      if (!outStream) return unlink();
      if (outStream.closed) return unlink();
      function onReleased() {
        outStream.removeListener("close", onReleased);
        outStream.removeListener("error", onReleased);
        unlink();
      }
      outStream.once("close", onReleased);
      outStream.once("error", onReleased);
      outStream.destroy();
    };
    module.exports = function(opts) {
      return new DiskStorage(opts);
    };
  }
});

// node_modules/multer/storage/memory.js
var require_memory = __commonJS({
  "node_modules/multer/storage/memory.js"(exports, module) {
    function MemoryStorage(opts) {
    }
    MemoryStorage.prototype._handleFile = function _handleFile(req, file, cb) {
      var chunks = [];
      file.stream.on("data", function(chunk) {
        chunks.push(chunk);
      });
      file.stream.on("end", function() {
        var buffer = Buffer.concat(chunks);
        cb(null, {
          buffer,
          size: buffer.length
        });
      });
    };
    MemoryStorage.prototype._removeFile = function _removeFile(req, file, cb) {
      delete file.buffer;
      cb(null);
    };
    module.exports = function(opts) {
      return new MemoryStorage(opts);
    };
  }
});

// node_modules/multer/index.js
var require_multer = __commonJS({
  "node_modules/multer/index.js"(exports, module) {
    var makeMiddleware = require_make_middleware();
    var diskStorage = require_disk();
    var memoryStorage = require_memory();
    var MulterError = require_multer_error();
    var validateLimits = require_validate_limits();
    function allowAll(req, file, cb) {
      cb(null, true);
    }
    function Multer(options) {
      if (options.storage) {
        this.storage = options.storage;
      } else if (options.dest) {
        this.storage = diskStorage({ destination: options.dest });
      } else {
        this.storage = memoryStorage();
      }
      if (options.limits && typeof options.limits !== "function") validateLimits(options.limits);
      this.limits = options.limits;
      this.preservePath = options.preservePath;
      this.defParamCharset = options.defParamCharset || "latin1";
      this.defCharset = options.defCharset;
      this.highWaterMark = options.highWaterMark;
      this.fileHwm = options.fileHwm;
      this.fileFilter = options.fileFilter || allowAll;
      if (options.streamHandler !== void 0 && typeof options.streamHandler !== "function") {
        throw new TypeError("Expected streamHandler to be a function");
      }
      this.streamHandler = options.streamHandler;
    }
    Multer.prototype._makeMiddleware = function(fields, fileStrategy) {
      function setup() {
        var fileFilter = this.fileFilter;
        var filesLeft = /* @__PURE__ */ Object.create(null);
        fields.forEach(function(field) {
          if (typeof field.maxCount === "number") {
            filesLeft[field.name] = field.maxCount;
          } else {
            filesLeft[field.name] = Infinity;
          }
        });
        function wrappedFileFilter(req, file, cb) {
          if ((filesLeft[file.fieldname] || 0) <= 0) {
            return cb(new MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname, file.originalname));
          }
          filesLeft[file.fieldname] -= 1;
          var settled = false;
          fileFilter(req, file, function(err, includeFile) {
            if (!settled) {
              settled = true;
              if (err || !includeFile) filesLeft[file.fieldname] += 1;
            }
            cb(err, includeFile);
          });
        }
        return {
          limits: this.limits,
          preservePath: this.preservePath,
          defParamCharset: this.defParamCharset,
          defCharset: this.defCharset,
          highWaterMark: this.highWaterMark,
          fileHwm: this.fileHwm,
          streamHandler: this.streamHandler,
          storage: this.storage,
          fileFilter: wrappedFileFilter,
          fileStrategy
        };
      }
      return makeMiddleware(setup.bind(this));
    };
    Multer.prototype.single = function(name) {
      return this._makeMiddleware([{ name, maxCount: 1 }], "VALUE");
    };
    Multer.prototype.array = function(name, maxCount) {
      return this._makeMiddleware([{ name, maxCount }], "ARRAY");
    };
    Multer.prototype.fields = function(fields) {
      return this._makeMiddleware(fields, "OBJECT");
    };
    Multer.prototype.none = function() {
      return this._makeMiddleware([], "NONE");
    };
    Multer.prototype.any = function() {
      function setup() {
        return {
          limits: this.limits,
          preservePath: this.preservePath,
          defParamCharset: this.defParamCharset,
          defCharset: this.defCharset,
          highWaterMark: this.highWaterMark,
          fileHwm: this.fileHwm,
          streamHandler: this.streamHandler,
          storage: this.storage,
          fileFilter: this.fileFilter,
          fileStrategy: "ARRAY"
        };
      }
      return makeMiddleware(setup.bind(this));
    };
    function multer2(options) {
      if (options === void 0) {
        return new Multer({});
      }
      if (typeof options === "object" && options !== null) {
        return new Multer(options);
      }
      throw new TypeError("Expected object for argument options");
    }
    module.exports = multer2;
    module.exports.diskStorage = diskStorage;
    module.exports.memoryStorage = memoryStorage;
    module.exports.MulterError = MulterError;
  }
});

// server.ts
import { parentPort } from "node:worker_threads";
import express from "express";
import fs5 from "node:fs";

// src/server/db.ts
import mysql from "mysql2/promise";

// src/types/shiftPlan.ts
var SHIFT_MODELS = ["MX", "A8", "J6", "J7", "J8"];

// src/data/auditCatalogData.json
var auditCatalogData_default = [
  {
    code: "A1",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0426\u0430\u0440\u0430\u043F\u0438\u043D\u044B",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: L\u2265 1.0mm ; d\u22654.0mm L\u22657.0mm",
      "50 \u0431.: L \uFF1C 1.0mm; d\uFF1C4.0mm L\uFF1C7.0mm",
      "100 \u0431.: d\u22654.0mm L\u22657.0mm; d\u22655.0mm L\u226510.0mm",
      "50 \u0431.: 4.0mm \uFF1E d \uFF1E 1.0mm 7.0mm \uFF1E L \u22655.0mm; 5.0mm\uFF1E d \uFF1E 4.0mm 10.0mm \uFF1E L \u22657.0mm"
    ]
  },
  {
    code: "A2",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0413\u0440\u044F\u0437\u044C \u0432 \u043A\u0440\u0430\u0441\u043A\u0435",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: d \u2265 1.5 mm L\u2265 3.0mm ; d\u2265 2.0mm  L\u2265 4.0mm",
      "30 \u0431.: d\u22651.0 mm  L\u2265 2.0mm ; d \u2265 1.5 mm L \u2265 2.5 mm",
      "10 \u0431.: d \u2265 0.5 mm L \u2265 0.5 mm; d \u2265 1.5mm L \u2265 4.5 mm"
    ]
  },
  {
    code: "A3",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0420\u0430\u0437\u043D\u0438\u0446\u0430 \u0432 \u0446\u0432\u0435\u0442\u0435 / \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u043E\u043A\u0440\u0430\u0441\u043A\u0438 / \u0432\u044B\u0446\u0432\u0435\u0442\u0430\u043D\u0438\u0435",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430, \u043E\u0442\u0447\u0451\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u041F\u043E\u0447\u0442\u0438 \u0432\u0441\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u0441\u0447\u0438\u0442\u0430\u044E\u0442, \u0447\u0442\u043E \u0446\u0432\u0435\u0442 \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F, \u0438 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043F\u0435...",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430, \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430, \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u0435.; \u0412\u0438\u0434\u0438\u043C\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C."
    ]
  },
  {
    code: "A4",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u041F\u043E\u0434\u0442\u0435\u043A\u0438",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: L \u2265 20 \u043C\u043C, \u0428 \u2265 4 \u043C\u043C (\u041F\u0440\u0438 \u043E\u0446\u0435\u043D\u043A\u0435 \u043D\u0430 \u043E\u0449\u0443\u043F\u044C \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u044F\u0432\u043D\u0430\u044F \u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0438).; L \u2265 40 \u043C\u043C, \u0428 \u2265 6 \u043C\u043C (\u041F\u0440\u0438 \u043E\u0446\u0435\u043D\u043A\u0435 \u043D\u0430 \u043E\u0449\u0443\u043F\u044C \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441...",
      "30 \u0431.: 20 \u043C\u043C \uFF1E L \u2265 4 \u043C\u043C 4 \u043C\u043C \uFF1E \u0428 \u2265 2 \u043C\u043C (\u041F\u0440\u0438 \u043E\u0446\u0435\u043D\u043A\u0435 \u043D\u0430 \u043E\u0449\u0443\u043F\u044C \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0438).; 40 \u043C\u043C \uFF1E L \u2265 6 \u043C\u043C 6 \u043C\u043C \uFF1E \u0428 \u2265 3 \u043C\u043C (\u041F\u0440\u0438 \u043E\u0446\u0435\u043D...",
      "10 \u0431.: 4 \u043C\u043C \uFF1E L, 2 \u043C\u043C \uFF1E\u0428 (\u041F\u0440\u0438 \u043E\u0446\u0435\u043D\u043A\u0435 \u043D\u0430 \u043E\u0449\u0443\u043F\u044C \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u043B\u0451\u0433\u043A\u0430\u044F \u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0438).; 6 \u043C\u043C \uFF1E L, 3 \u043C\u043C \uFF1E\u0428 (\u041F\u0440\u0438 \u043E\u0446\u0435\u043D\u043A\u0435 \u043D\u0430 \u043E\u0449\u0443\u043F\u044C \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u043B..."
    ]
  },
  {
    code: "A5",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\xAB\u0410\u043F\u0435\u043B\u044C\u0441\u0438\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0440\u043A\u0430\xBB / \u0448\u0430\u0433\u0440\u0435\u043D\u044C",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0412\u0438\u0434\u043D\u043E \u0441 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F >1 \u043C \u043E\u0442 \u043A\u0443\u0437\u043E\u0432\u0430, \u043E\u0447\u0435\u043D\u044C \u0441\u0438\u043B\u044C\u043D\u0430\u044F \xAB\u0430\u043F\u0435\u043B\u044C\u0441\u0438\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0440\u043A\u0430\xBB (\u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u044E\u0442 \u0432\u0435\u0440\u0445\u043D\u0438\u0439 \u043F\u0440\u0435\u0434\u0435\u043B \u0431\u043E\u043B\u0435\u0435 \u0447\u0435\u043C \u043D\u0430 5...",
      "30 \u0431.: \u0412\u0438\u0434\u043D\u043E \u0441 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F >1 \u043C \u043E\u0442 \u043A\u0443\u0437\u043E\u0432\u0430, \u0437\u0430\u043C\u0435\u0442\u043D\u0430\u044F \xAB\u0430\u043F\u0435\u043B\u044C\u0441\u0438\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0440\u043A\u0430\xBB (\u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0443).",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \xAB\u0430\u043F\u0435\u043B\u044C\u0441\u0438\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0440\u043A\u0430\xBB \u0441 \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u043C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E\u043C \u0438\u043B\u0438 \u0443\u0447\u0430\u0441\u0442\u043A\u0430\u043C\u0438 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0439 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B (\u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u0441\u043E\u043E..."
    ]
  },
  {
    code: "A6",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: ": \u041E\u0432\u0435\u0440\u0441\u043F\u0440\u0435\u0439",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u043E \u0431\u0440\u043E\u0441\u0430\u044E\u0449\u0430\u044F\u0441\u044F \u0432 \u0433\u043B\u0430\u0437\u0430 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u0442\u043E\u043D\u0430 (\u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0438 \u0442\u0451\u043C\u043D\u044B\u0435 \u0443\u0447\u0430\u0441\u0442\u043A\u0438).",
      "30 \u0431.: \u0412\u0438\u0434\u043D\u043E \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C \u0438\u043B\u0438 \u0432\u0438\u0434\u043D\u043E \u043F\u0440\u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0438\u0438 \u043F\u043E\u0434 \u0440\u0430\u0437\u043D\u044B\u043C\u0438 \u0443\u0433\u043B\u0430\u043C\u0438; \u0412\u0438\u0434\u043D\u043E \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C",
      "10 \u0431.: \u041C\u043E\u0436\u043D\u043E \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043F\u0440\u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0438\u0438 \u043F\u043E\u0434 \u0440\u0430\u0437\u043D\u044B\u043C\u0438 \u0443\u0433\u043B\u0430\u043C\u0438; \u0412\u0438\u0434\u043D\u043E \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C"
    ]
  },
  {
    code: "A7",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u041C\u0430\u0442\u043E\u0432\u043E\u0441\u0442\u044C",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u043E\u0435 \u0438 \u044F\u0432\u043D\u043E\u0435 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0433\u043B\u044F\u043D\u0446\u0430.",
      "30 \u0431.: \u041E\u0442\u0447\u0435\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u043D\u043E\u0435 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0433\u043B\u044F\u043D\u0446\u0430",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0435 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0433\u043B\u044F\u043D\u0446\u0430."
    ]
  },
  {
    code: "A8",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0421\u043B\u0435\u0434\u044B \u0440\u0435\u043C\u043E\u043D\u0442\u0430 (\u0448\u043B\u0438\u0444\u043E\u0432\u043A\u0430 / \u043F\u043E\u043A\u0440\u0430\u0441\u043A\u0430 / \u043F\u043E\u043B\u0438\u0440\u043E\u0432\u043A\u0430 \u0438 \u0442.\u0434.)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: d \u2265 2.0 \u043C\u043C \xD8\u0412\u0438\u0434\u043D\u044B \u043F\u0440\u0438 \u043F\u0440\u044F\u043C\u043E\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u0435 (\u0442\u044F\u0436\u0451\u043B\u044B\u0435, \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u044E\u0449\u0438\u0435); d > 5.0 \u043C\u043C \xD8 \u0412\u0438\u0434\u043D\u044B \u043F\u0440\u0438 \u043F\u0440\u044F\u043C\u043E\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u0435 (\u0442\u044F\u0436\u0451\u043B\u044B\u0435, \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u044E\u0449\u0438\u0435)",
      "30 \u0431.: d < 2.0 \u043C\u043C \xD8\u0412\u0438\u0434\u043D\u044B \u043F\u0440\u0438 \u043F\u0440\u044F\u043C\u043E\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u0435; 5.0 \u043C\u043C \xD8 > d > 3.0 \u043C\u043C \xD8 \u0412\u0438\u0434\u043D\u044B \u043F\u0440\u0438 \u043F\u0440\u044F\u043C\u043E\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u0435",
      "10 \u0431.: \u041F\u0440\u0438 \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u043C \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0438\u0438 \u0432\u0438\u0434\u043D\u044B \u0441\u043B\u0435\u0434\u044B \u043F\u043E\u0434\u043A\u0440\u0430\u0441\u043A\u0438 \u043A\u0440\u0430\u0441\u043A\u0438",
      "50 \u0431.: \u0422\u044F\u0436\u0451\u043B\u044B\u0435 d > 100 \u043C\u043C \xD8; \u0422\u044F\u0436\u0451\u043B\u044B\u0435 d > 200 \u043C\u043C \xD8"
    ]
  },
  {
    code: "A9",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0414\u0435\u0444\u0435\u043A\u0442\u044B \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u043A\u0430 (\u0438\u043B\u0438 \u041F\u0412\u0425)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041F\u0443\u0437\u044B\u0440\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043B\u043E\u043F\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438, \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0440\u0430\u0437\u043C\u0435\u0440\u0430.",
      "30 \u0431.: 2 \u0438\u043B\u0438 \u0431\u043E\u043B\u0435\u0435 \u043F\u0443\u0437\u044B\u0440\u0435\u0439 d > 5 \u043C\u043C \xD8.; \u041F\u0443\u0437\u044B\u0440\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043B\u043E\u043F\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438, \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0440\u0430\u0437\u043C\u0435\u0440\u0430.",
      "10 \u0431.: 1 \u043F\u0443\u0437\u044B\u0440\u044C d > 5 \u043C\u043C \xD8 \u0438\u043B\u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u0443\u0437\u044B\u0440\u0435\u0439 d > 3 \u043C\u043C \xD8 \u043D\u0430 \u0434\u043B\u0438\u043D\u0435 100 \u043C\u043C; 1 \u0438\u043B\u0438 2 \u043F\u0443\u0437\u044B\u0440\u044F d > 5 \u043C\u043C \xD8 5 \u0438\u043B\u0438 \u0431\u043E\u043B\u0435\u0435 \u043F\u0443\u0437\u044B\u0440\u0435\u0439 d > 3 \u043C\u043C \xD8",
      "50 \u0431.: \u0422\u0440\u0435\u0449\u0438\u043D\u044B \u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u043A\u0430 L > 30 \u043C\u043C, \u0438 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435.; \u0422\u0440\u0435\u0449\u0438\u043D\u044B \u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u043A\u0430 L > 50 \u043C\u043C, \u0438 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435."
    ]
  },
  {
    code: "A10",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u041A\u0440\u0430\u0442\u0435\u0440\u044B/\u043A\u0430\u043F\u043B\u0438",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: d\u2265 2.0mm\xD8 ; d\u2265 3.0mm\xD8",
      "30 \u0431.: d\u22651.0mm\xD8; d\u22651.0mm\xD8",
      "10 \u0431.: D \uFF1C1.0mm\xD8"
    ]
  },
  {
    code: "A11",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: ": \u0422\u043E\u043D\u043A\u0438\u0439 \u0441\u043B\u043E\u0439",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u042F\u0432\u043D\u043E\u0435 \u043E\u0431\u043D\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 (\u0433\u0440\u0443\u043D\u0442\u0430/\u043C\u0435\u0442\u0430\u043B\u043B\u0430).; \u0411\u0435\u0441\u0446\u0432\u0435\u0442\u043D\u0430\u044F \u043A\u0440\u0430\u0441\u043A\u0430 \u0438\u043B\u0438 \u044F\u0432\u043D\u043E\u0435 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u0435 \u0432 \u0446\u0432\u0435\u0442\u0435 \u043A\u0440\u0430\u0441\u043A\u0438/\u043E\u0441\u043D\u043E\u0432\u044B.",
      "30 \u0431.: \u041F\u0440\u043E\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 (\u0433\u0440\u0443\u043D\u0442\u0430).; \u042F\u0432\u043D\u043E\u0435 \u043E\u0431\u043D\u0430\u0436\u0435\u043D\u0438\u0435 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 (\u0433\u0440\u0443\u043D\u0442\u0430/\u043C\u0435\u0442\u0430\u043B\u043B\u0430)."
    ]
  },
  {
    code: "A12",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0420\u0436\u0430\u0432\u0447\u0438\u043D\u0430 / \u041A\u043E\u0440\u0440\u043E\u0437\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430 \u043D\u0430 \u0434\u0435\u0442\u0430\u043B\u044F\u0445 \u0438\u043B\u0438 \u0440\u0436\u0430\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0432\u0441\u0451\u043C \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430 \u0438\u043B\u0438 \u0440\u0436\u0430\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u0434\u0435\u0442\u0430\u043B\u0435\u0439.",
      "30 \u0431.: \u0421\u043B\u0430\u0431\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430 \u0438\u043B\u0438 \u0440\u0436\u0430\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u0434\u0435\u0442\u0430\u043B\u0435\u0439."
    ]
  },
  {
    code: "A13",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0414\u0435\u0444\u0435\u043A\u0442 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0433\u043E \u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F (\u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u0433\u0440\u0430\u043D\u0438\u0446\u044B \u0446\u0432\u0435\u0442\u0430)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0413\u0440\u0430\u043D\u0438\u0446\u0430 \u0441\u0442\u044B\u043A\u0430 \u044F\u0432\u043D\u043E \u043D\u0435\u0440\u043E\u0432\u043D\u0430\u044F \u0441 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F 1,5 \u043C.",
      "30 \u0431.: \u041D\u0435\u0440\u043E\u0432\u043D\u044B\u0435 \u0441\u0442\u044B\u043A\u0438 \u0438\u043B\u0438 \u0441\u043B\u0435\u0434\u044B \u0441\u0442\u044B\u043A\u043E\u0432, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0432\u0431\u043B\u0438\u0437\u0438.; \u041D\u0435\u0440\u043E\u0432\u043D\u044B\u0439 \u0441\u0442\u044B\u043A \u0438\u043B\u0438 \u0441\u043B\u0435\u0434\u044B \u0441\u0442\u044B\u043A\u0430, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0441 \u0431\u043B\u0438\u0437\u043A\u043E\u0433\u043E \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F, \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u043D\u044B\u0439 \u0432 \u0437\u043D...",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0435\u0440\u043E\u0432\u043D\u043E\u0441\u0442\u044C \u043A\u0440\u0430\u044F \u0441\u0442\u044B\u043A\u0430 \u0438\u043B\u0438 \u0441\u043B\u0435\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F."
    ]
  },
  {
    code: "A14",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0421\u043B\u0435\u0434\u044B \u043A\u0440\u0430\u0441\u043A\u0438",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: L\uFF1E3mm; L\uFF1E5mm",
      "30 \u0431.: L\uFF1E1mm; L\uFF1E3mm",
      "50 \u0431.: L\uFF1E5mm; L\uFF1E8mm",
      "30 \u0431.: L\uFF1E3mm; L\uFF1E5mm"
    ]
  },
  {
    code: "A15",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u041F\u043B\u043E\u0445\u0430\u044F \u043E\u0447\u0438\u0441\u0442\u043A\u0430 / \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u044F / \u0436\u0438\u0440\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0420\u0435\u0437\u043A\u043E \u0431\u0440\u043E\u0441\u0430\u044E\u0449\u0435\u0435\u0441\u044F \u0432 \u0433\u043B\u0430\u0437\u0430 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u0435, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u044F, \u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0435 \u0432\u043B\u0430\u0436\u043D\u043E\u0439 \u0441\u0430\u043B\u0444\u0435\u0442\u043A\u043E\u0439.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u043E\u0442\u043B\u0438\u0447\u0438\u0435 + \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u0435, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0441\u0442\u043E \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u043B\u0430\u0436\u043D\u043E\u0439 \u0442\u0440\u044F\u043F\u043A\u043E\u0439.",
      "10 \u0431.: \u0417\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u0435 \u0441 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0446\u0432\u0435\u0442\u043E\u0432\u044B\u043C \u043E\u0442\u043B\u0438\u0447\u0438\u0435\u043C."
    ]
  },
  {
    code: "A16",
    zone: "A",
    category: "Paint",
    categoryRu: "\u041B\u041A\u041F",
    title: "\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u043B\u0430\u043A\u043E\u043A\u0440\u0430\u0441\u043E\u0447\u043D\u043E\u0433\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F",
    scores: [
      50
    ],
    hints: [
      "50 \u0431.: \uFF1E 350um; \u0416\u0430\u043B\u043E\u0431\u044B \u043D\u0430 \u0432\u043E\u0437\u0432\u0440\u0430\u0442 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F, \u0430\u043D\u0430\u043B\u043E\u0433\u0438\u0447\u043D\u044B\u0435 \u0442\u0435\u043C, \u0447\u0442\u043E \u043F\u043E\u0441\u0442\u0443\u043F\u0430\u044E\u0442 \u0432 \u0441\u0442\u0440\u0430\u043D\u0430\u0445 \u0415\u0421."
    ]
  },
  {
    code: "B1",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0412\u043C\u044F\u0442\u0438\u043D\u044B/\u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u0438",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0435 \u0432\u043C\u044F\u0442\u0438\u043D\u044B / \u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u0432\u043C\u044F\u0442\u0438\u043D\u044B / \u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.",
      "10 \u0431.: \u0412\u043C\u044F\u0442\u0438\u043D\u044B / \u0432\u044B\u043F\u0443\u043A\u043B\u043E\u0441\u0442\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D\u043D\u044B\u043C \u0443\u0433\u043B\u043E\u043C."
    ]
  },
  {
    code: "B2",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F/\u0418\u0437\u0433\u0438\u0431/\u0412\u043E\u043B\u043D\u0430 (\u043D\u0435\u0440\u043E\u0432\u043D\u043E\u0441\u0442\u044C)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0438\u043B\u0438 \u043C\u043D\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 \u043E\u0447\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.",
      "30 \u0431.: \u041E\u0447\u0435\u0432\u0438\u0434\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0438\u043B\u0438 \u043C\u043D\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0438\u043B\u0438 \u043C\u043D\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D...",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D\u043D\u044B\u043C\u0438 \u0443\u0433\u043B\u0430\u043C\u0438.; \u041E\u0447\u0435\u0432\u0438\u0434\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C."
    ]
  },
  {
    code: "B3",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0421\u043B\u0435\u0434\u044B \u0440\u0435\u043C\u043E\u043D\u0442\u0430 (\u0441\u043B\u0435\u0434\u044B \u0437\u0430\u0447\u0438\u0441\u0442\u043A\u0438/\u0448\u043B\u0438\u0444\u043E\u0432\u043A\u0438 \u0438 \u0442.\u0434.)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041E\u0447\u0435\u043D\u044C \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0435 \u0441\u043B\u0435\u0434\u044B \u0448\u043B\u0438\u0444\u043E\u0432\u043A\u0438.",
      "30 \u0431.: \u0421\u043B\u0435\u0434\u044B \u043F\u043E\u043B\u0438\u0440\u043E\u0432\u043A\u0438 \u0432\u0438\u0434\u043D\u044B \u0441 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0432\u0437\u0433\u043B\u044F\u0434\u0430.",
      "10 \u0431.: \u041E\u0447\u0435\u043D\u044C \u043B\u0451\u0433\u043A\u0438\u0435 \u0441\u043B\u0435\u0434\u044B \u0448\u043B\u0438\u0444\u043E\u0432\u043A\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u0440\u0438 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D\u043D\u043E\u043C \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0438 \u0432\u0437\u0433\u043B\u044F\u0434\u0430."
    ]
  },
  {
    code: "B4",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0420\u0430\u0437\u043D\u0438\u0446\u0430 \u0437\u0430\u0437\u043E\u0440\u043E\u0432 (\u0431\u043E\u043B\u044C\u0448\u0430\u044F/\u043C\u0430\u043B\u0430\u044F/\u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u0430\u044F)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0417\u0430\u0437\u043E\u0440 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0434\u043E\u043F\u0443\u0441\u043A \u043D\u0430 100% \u0438 \u0431\u043E\u043B\u0435\u0435; \u0417\u0430\u0437\u043E\u0440 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0434\u043E\u043F\u0443\u0441\u043A \u043D\u0430 150% \u0438 \u0431\u043E\u043B\u0435\u0435",
      "30 \u0431.: \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0434\u043E\u043F\u0443\u0441\u043A\u043E\u0432 \u043F\u043E DTS",
      "10 \u0431.: \u0421\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 DTS, \u043D\u043E \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0438\u043C\u0435\u0435\u0442 \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0432\u0438\u0434.; \u041F\u043B\u043E\u0445\u043E\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u044D\u0444\u0444\u0435\u043A\u0442"
    ]
  },
  {
    code: "B5",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0420\u0430\u0437\u043D\u043E\u0441\u0442\u044C \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0435\u0439",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0434\u043E\u043F\u0443\u0441\u043A\u0430 DTS \u0432 150%.; \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0434\u043E\u043F\u0443\u0441\u043A\u0430 DTS \u0432 200%",
      "30 \u0431.: \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0434\u043E\u043F\u0443\u0441\u043A\u0430 DTS.",
      "10 \u0431.: \u0421\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043E\u043F\u0443\u0441\u043A\u0443 DTS, \u043D\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0435 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435.; \u041F\u043B\u043E\u0445\u043E\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u044D\u0444\u0444\u0435\u043A\u0442."
    ]
  },
  {
    code: "B6",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u041D\u0435\u0441\u043E\u043E\u0441\u043D\u043E\u0441\u0442\u044C",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0411\u043E\u043B\u0435\u0435 1,5 \u043C\u043C; \u0411\u043E\u043B\u0435\u0435 2 mm",
      "30 \u0431.: 1.0\uFF5E1.5 mm; 1.0\uFF5E2.0 mm",
      "10 \u0431.: 1 \u043C\u043C \u0438 \u043C\u0435\u043D\u0435\u0435, \u043F\u0440\u0438 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u043C \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0435 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C.; \u041F\u043B\u043E\u0445\u043E\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u044D\u0444\u0444\u0435\u043A\u0442."
    ]
  },
  {
    code: "B7",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0414\u0435\u0444\u0435\u043A\u0442 \u0441\u0432\u0430\u0440\u043A\u0438",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u0414\u0435\u0444\u0435\u043A\u0442\u044B \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u0432\u0430\u0440\u043D\u044B\u0445 \u0442\u043E\u0447\u0435\u043A \u0438 \u0448\u0432\u043E\u0432: \u043F\u0440\u043E\u0436\u043E\u0433, \u043D\u0435\u043F\u0440\u043E\u0432\u0430\u0440, \u043E\u0442\u0440\u044B\u0432 (\u0440\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435), \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0441\u0432\u0430\u0440\u043D\u043E\u0433\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F.",
      "50 \u0431.: \u0414\u0435\u0444\u0435\u043A\u0442\u044B \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u0432\u0430\u0440\u043D\u044B\u0445 \u0442\u043E\u0447\u0435\u043A \u0438 \u0448\u0432\u043E\u0432: \u043F\u0440\u043E\u0436\u043E\u0433, \u043D\u0435\u043F\u0440\u043E\u0432\u0430\u0440, \u043E\u0442\u0440\u044B\u0432 (\u0440\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435), \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0441\u0432\u0430\u0440\u043D\u043E\u0433\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F.",
      "100 \u0431.: \u0421\u0432\u0430\u0440\u043D\u044B\u0435 \u043E\u0441\u0442\u0430\u0442\u043A\u0438 (\u0433\u0440\u0430\u0442/\u0437\u0430\u0443\u0441\u0435\u043D\u0446\u044B) \u0441 \u043E\u0441\u0442\u0440\u044B\u043C\u0438 \u043A\u0440\u043E\u043C\u043A\u0430\u043C\u0438, \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u044B\u0435 \u043F\u0440\u0438\u0447\u0438\u043D\u0438\u0442\u044C \u0442\u0440\u0430\u0432\u043C\u0443 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044E.",
      "50 \u0431.: \u0421\u0432\u0430\u0440\u043D\u044B\u0435 \u043E\u0441\u0442\u0430\u0442\u043A\u0438 (\u0433\u0440\u0430\u0442) \u0441 \u043E\u0441\u0442\u0440\u044B\u043C\u0438 \u043A\u0440\u043E\u043C\u043A\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u0442\u0440\u0430\u0432\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F."
    ]
  },
  {
    code: "B8",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0414\u0435\u0444\u0435\u043A\u0442\u044B \u0448\u0442\u0430\u043C\u043F\u043E\u0432\u043A\u0438",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C\u0438 \u0443\u0447\u0430\u0441\u0442\u043A\u0430\u043C\u0438 \u043C\u0435\u0442\u0430\u043B\u043B\u0430 (\u0438\u0437\u0431\u044B\u0442\u043E\u043A \u043C\u0435\u0442\u0430\u043B\u043B\u0430 / \u043D\u0430\u0445\u043B\u0435\u0441\u0442). \u0414\u0435\u0444\u0435\u043A\u0442 \u0441\u0440\u0430\u0437\u0443 \u0431\u0440\u043E\u0441\u0430\u0435\u0442\u0441\u044F \u0432 \u0433\u043B\u0430\u0437\u0430, \u0433\u0440\u0443\u0431\u044B\u0439, \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439.; \u041A\u0430\u0441\u0430\u043D...",
      "50 \u0431.: \u042F\u0432\u043D\u043E \u0432\u0438\u0434\u043D\u044B \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0414\u0435\u0444\u0435\u043A\u0442 \u0441\u0440\u0430\u0437\u0443 \u0431\u0440\u043E\u0441\u0430\u0435\u0442\u0441\u044F \u0432 \u0433\u043B\u0430\u0437\u0430, \u0433\u0440\u0443\u0431\u044B\u0439, \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439.",
      "30 \u0431.: \u0412\u0438\u0434\u043D\u044B \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u042F\u0432\u043D\u043E \u0432\u0438\u0434\u043D\u044B \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.",
      "10 \u0431.: \u0421\u043B\u0430\u0431\u043E \u0432\u0438\u0434\u043D\u044B \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u043C\u0438 \u0443\u0433\u043B\u0430\u043C\u0438."
    ]
  },
  {
    code: "B9",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0414\u0435\u0444\u0435\u043A\u0442 \u0437\u0430\u0432\u0430\u043B\u044C\u0446\u043E\u0432\u043A\u0438",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0439 \u0434\u0435\u0444\u0435\u043A\u0442 \u0437\u0430\u0432\u0430\u043B\u044C\u0446\u043E\u0432\u043A\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C (\u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430).",
      "30 \u0431.: \u042F\u0432\u043D\u044B\u0439 \u0434\u0435\u0444\u0435\u043A\u0442 \u0437\u0430\u0432\u0430\u043B\u044C\u0446\u043E\u0432\u043A\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0434\u0435\u0444\u0435\u043A\u0442 \u0440\u0430\u0441\u0441\u043B\u043E\u0435\u043D\u0438\u044F, \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C."
    ]
  },
  {
    code: "B10",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u041E\u0441\u0442\u0440\u044B\u0435 \u043A\u0440\u043E\u043C\u043A\u0438",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041D\u0430\u043B\u0438\u0447\u0438\u0435 \u043E\u0441\u0442\u0440\u044B\u0445 \u0437\u0430\u0443\u0441\u0435\u043D\u0446\u0435\u0432 \u043D\u0430 \u043A\u0440\u043E\u043C\u043A\u0430\u0445, \u0441\u043E\u0437\u0434\u0430\u044E\u0449\u0438\u0445 \u044F\u0432\u043D\u0443\u044E \u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0442\u0440\u0430\u0432\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u0430.",
      "50 \u0431.: \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u0442\u0440\u0430\u0432\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u0438 \u043F\u0440\u0438\u043A\u043E\u0441\u043D\u043E\u0432\u0435\u043D\u0438\u0438.",
      "30 \u0431.: \u041E\u0442\u0447\u0435\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043A\u0440\u043E\u043C\u043E\u0447\u043D\u044B\u0435 \u0437\u0430\u0443\u0441\u0435\u043D\u0446\u044B.",
      "10 \u0431.: \u0417\u0430\u0443\u0441\u0435\u043D\u0446\u044B \u043F\u043E \u043A\u0440\u043E\u043C\u043A\u0435, \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u043F\u0440\u0438 \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u043C \u043E\u0441\u043C\u043E\u0442\u0440\u0435"
    ]
  },
  {
    code: "B11",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u0426\u0430\u0440\u0430\u043F\u0438\u043D\u044B/\u0441\u043A\u043E\u043B\u044B/\u0432\u043C\u044F\u0442\u0438\u043D\u044B",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0435 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B \u0438 \u0432\u043C\u044F\u0442\u0438\u043D\u044B \u043D\u0430 \u043B\u0438\u0441\u0442\u043E\u0432\u043E\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u0435.",
      "50 \u0431.: \u042F\u0432\u043D\u044B\u0435 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B \u0438 \u0432\u043C\u044F\u0442\u0438\u043D\u044B \u043D\u0430 \u043B\u0438\u0441\u0442\u043E\u0432\u043E\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u0435.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B \u0438 \u0432\u043C\u044F\u0442\u0438\u043D\u044B \u043D\u0430 \u043B\u0438\u0441\u0442\u043E\u0432\u043E\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u0435."
    ]
  },
  {
    code: "B12",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u0430\u044F \u0436\u0435\u0441\u0442\u043A\u043E\u0441\u0442\u044C \u043B\u0438\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0430",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041F\u0440\u0438 \u043C\u043E\u0439\u043A\u0435 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F \u043F\u0440\u0438 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u043C \u0443\u0441\u0438\u043B\u0438\u0438 \u0447\u0430\u0441\u0442\u044C \u0438\u043B\u0438 \u0432\u0441\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u0438\u0437\u0434\u0430\u0435\u0442 \u0434\u0440\u0435\u0431\u0435\u0437\u0436\u0430\u0449\u0438\u0439 (BEKO) \u0437\u0432\u0443\u043A.; \u0411\u043E\u043B\u044C\u0448\u043E\u0435 \u0443\u0433\u043B\u0443\u0431\u043B\u0435\u043D\u0438\u0435.",
      "50 \u0431.: \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u0434\u0440\u0435\u0431\u0435\u0437\u0436\u0430\u0449\u0438\u0439 (BEKO) \u0437\u0432\u0443\u043A \u0447\u0430\u0441\u0442\u0438 \u0438\u043B\u0438 \u0432\u0441\u0435\u0439 \u043F\u0430\u043D\u0435\u043B\u0438.; \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0435 \u0443\u0433\u043B\u0443\u0431\u043B\u0435\u043D\u0438\u0435.",
      "30 \u0431.: \u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0432\u0435\u0441\u0430 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u0434\u0440\u0435\u0431\u0435\u0437\u0436\u0430\u0449\u0438\u0439 (BEKO) \u0437\u0432\u0443\u043A \u0447\u0430\u0441\u0442\u0438 \u0438\u043B\u0438 \u0432\u0441\u0435\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u0432 \u0446\u0435\u043B\u043E\u043C.; \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0443\u0433\u043B\u0443\u0431\u043B\u0435\u043D\u0438\u044F."
    ]
  },
  {
    code: "B13",
    zone: "B",
    category: "Body",
    categoryRu: "\u041A\u0443\u0437\u043E\u0432",
    title: "\u041A\u0430\u0441\u0430\u043D\u0438\u0435/\u043A\u043E\u043D\u0442\u0430\u043A\u0442/\u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u0437\u043E\u0440 \u043C\u0430\u043B",
    scores: [
      100,
      50
    ],
    hints: [
      "100 \u0431.: \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u043C\u0438\u0441\u044F \u0447\u0430\u0441\u0442\u044F\u043C\u0438 \u0438\u043B\u0438 \u0421\u043A\u043E\u043B\u044B/\u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B \u0432 \u041B\u041A\u041F \u0438\u0437-\u0437\u0430 \u043A\u0430\u0441\u0430\u043D\u0438\u044F \u043C\u0435\u0436\u0434\u0443 \u043D\u0435\u043F\u043E\u0434\u0432\u0438\u0436\u043D\u044B\u043C\u0438 \u0447\u0430\u0441\u0442\u044F\u043C\u0438.",
      "50 \u0431.: \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u043A\u0430\u0441\u0430\u043D\u0438\u044F \u0441 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u043C\u0438\u0441\u044F \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u043C\u0438 (\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0439 \u041B\u041A\u041F \u043D\u0435\u0442) \u0438\u043B\u0438 \u043F\u043E\u0442\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0435."
    ]
  },
  {
    code: "C1",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u043E\u0434\u043D\u043E\u0440\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "30 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0443\u0437\u043B\u044B \u0431\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B.",
      "100 \u0431.: \u0413\u0440\u0443\u0431\u044B\u0439 \u0434\u0435\u0444\u0435\u043A\u0442 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B.",
      "50 \u0431.: \u042F\u0432\u043D\u043E \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u043D\u0430\u044F \u043D\u0435\u043E\u0434\u043D\u043E\u0440\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u043F\u043E \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u0435, \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044E, \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0435 \u0438\u043B\u0438 \u0446\u0432\u0435\u0442\u0443.",
      "30 \u0431.: \u041D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u043F\u043E \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0443 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B, \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044E, \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0435 \u0438\u043B\u0438 \u0446\u0432\u0435\u0442\u0443, \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u0430\u044F \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u043C \u0443\u0433\u043B\u043E\u043C \u043E\u0431\u0437\u043E\u0440\u0430."
    ]
  },
  {
    code: "C2",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430/\u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: 1. \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430/\u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430, \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0430\u044F \u043A \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u0438\u043B\u0438 \u043D\u0435\u0436\u0435\u043B\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442...",
      "100 \u0431.: 1. \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0438\u043B\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432, \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C. 2. \u041B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u0430\u044F \u043D\u0435\u043F\u0440...",
      "50 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F/\u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u043C\u0435\u043B\u043A\u0438\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: \u043A\u043B\u0438\u043F\u0441\u044B, \u0437\u0430\u0449\u0451\u043B\u043A\u0438, \u0432\u0438\u043D\u0442\u044B, \u0431\u043E\u043B\u0442\u044B, \u0433\u0430\u0439\u043A\u0438, \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0435 \u043F\u0440\u043E\u043A\u043B\u0430\u0434\u043A\u0438 \u0438 \u0443\u043F\u043B\u043E\u0442\u043D\u0438\u0442\u0435..."
    ]
  },
  {
    code: "C3",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 / \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: 1. \u041F\u0440\u043E\u043F\u0443\u0441\u043A \u0438\u043B\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0434\u0435\u043B\u0430\u044E\u0449\u0438\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u043D\u0435\u043F\u0440\u0438\u0433\u043E\u0434\u043D\u044B\u043C \u043A \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044E \u0438\u043B\u0438 \u043D\u0435\u0436\u0435\u043B\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C; 2. \u041F\u0440\u043E\u043F\u0443\u0441\u043A \u0438...",
      "100 \u0431.: 1. \u0414\u0435\u0442\u0430\u043B\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0442 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0438\u043B\u0438 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B. 2. \u041B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0438\u043B\u0438 ...",
      "50 \u0431.: \u041F\u0440\u043E\u043F\u0443\u0441\u043A \u0438\u043B\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u043C\u0435\u043B\u043A\u0438\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439: \u043A\u043B\u0438\u043F\u0441, \u0437\u0430\u0449\u0451\u043B\u043E\u043A, \u0432\u0438\u043D\u0442\u043E\u0432, \u0431\u043E\u043B\u0442\u043E\u0432, \u0433\u0430\u0435\u043A, \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0445 \u043F\u0440\u043E\u043A\u043B\u0430\u0434\u043E\u043A \u0438 \u0443\u043F\u043B\u043E\u0442\u043D\u0438\u0442\u0435\u043B\u0435\u0439, \u0440\u0435\u043A\u043B\u0430\u043C\u043D\u044B\u0445 \u044D\u0442\u0438\u043A..."
    ]
  },
  {
    code: "C4",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0443\u0437\u044B\u0440\u0435\u0439",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u043F\u0443\u0437\u044B\u0440\u044C \u043E\u0431\u0440\u0430\u0437\u0443\u044E\u0442\u0441\u044F \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0438\u043B\u0438 d > 3 \u043C\u043C.; \u041F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u043F\u0443\u0437\u044B\u0440\u044C \u043E\u0431\u0440\u0430\u0437\u0443\u044E\u0442\u0441\u044F \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0438\u043B\u0438 d > 5 \u043C\u043C.",
      "50 \u0431.: \u0422\u0440\u0435\u0449\u0438\u043D\u044B \u043F\u043E\u0441\u043B\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u044F \u043D\u0430 \u043F\u0443\u0437\u044B\u0440\u044C \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0438\u043B\u0438 d > 1,5 \u043C\u043C.; \u0422\u0440\u0435\u0449\u0438\u043D\u044B \u043F\u043E\u0441\u043B\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u044F \u043D\u0430 \u043F\u0443\u0437\u044B\u0440\u044C \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0438\u043B\u0438 d > 2,5 \u043C\u043C.",
      "30 \u0431.: d\uFF1E0.5mm; d\uFF1E1.5mm",
      "10 \u0431.: d \uFF1C0.5mm; d \uFF1C1.5mm"
    ]
  },
  {
    code: "C5",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0420\u0436\u0430\u0432\u0447\u0438\u043D\u0430/\u041A\u043E\u0440\u0440\u043E\u0437\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041E\u0447\u0435\u043D\u044C \u0441\u0438\u043B\u044C\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430.; \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430 \u043D\u0430 \u043B\u0435\u0433\u043A\u043E \u043F\u0440\u043E\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u0435\u043C\u044B\u0445 \u0443\u0447\u0430\u0441\u0442\u043A\u0430\u0445 \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u0436\u0430\u043B\u043E\u0431\u0430\u043C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430.; \u0414\u0430\u0436\u0435 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430, \u043F\u043E\u044F\u0432\u0438\u0432\u0448\u0430\u044F\u0441\u044F \u043D\u0430 \u043D\u043E\u0432\u043E\u043C \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435, \u0432\u044B\u0437\u043E\u0432\u0435\u0442 \u043D\u0435\u0434\u043E\u0432\u043E\u043B\u044C\u0441\u0442\u0432\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439.",
      "30 \u0431.: \u0421\u043B\u0430\u0431\u043E \u0437\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430."
    ]
  },
  {
    code: "C6",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
    scores: [
      300,
      100,
      50,
      30,
      10
    ],
    hints: [
      "300 \u0431.: \u041B\u044E\u0431\u044B\u0435 \u0441\u043B\u0443\u0447\u0430\u0438 \u043D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043E\u0442\u043A\u0430\u0437\u0443 \u0442\u0440\u0430\u043D...",
      "100 \u0431.: \u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0432\u043B\u0438\u044F\u044E\u0449\u0435\u0435 \u043D\u0430 \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438. \u041B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u043E\u0435, \u043E\u0447\u0435\u0432\u0438\u0434\u043D\u043E\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 (\u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0437\u0430\u043C\u0435\u043D\u044B).",
      "50 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0443\u0441\u0442\u0440\u0430\u043D\u044F\u0435\u043C\u044B\u0435 \u0440\u0435\u043C\u043E\u043D\u0442\u043E\u043C.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439."
    ]
  },
  {
    code: "C7",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043E\u0447\u0438\u0441\u0442\u043A\u0430/\u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u0435/\u0436\u0438\u0440\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u042F\u0432\u043D\u043E \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u0435, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u043B\u0430\u0436\u043D\u043E\u0439 \u0441\u0430\u043B\u0444\u0435\u0442\u043A\u043E\u0439 \u043F\u0440\u0438 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u043E\u0447\u0438\u0441\u0442\u043A\u0435.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0441\u0442\u043E\u0439\u043A\u0438\u0435 \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u044F, \u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0435 \u0432\u043B\u0430\u0436\u043D\u043E\u0439 \u0442\u0440\u044F\u043F\u043A\u043E\u0439 \u043F\u0440\u0438 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u043E\u0447\u0438\u0441\u0442\u043A\u0435.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0432 \u0446\u0432\u0435\u0442\u0435, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043D\u0435 \u0443\u0434\u0430\u0435\u0442\u0441\u044F \u043B\u0435\u0433\u043A\u043E \u0443\u0441\u0442\u0440\u0430\u043D\u0438\u0442\u044C."
    ]
  },
  {
    code: "C8",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0417\u0430\u0443\u0441\u0435\u043D\u0446\u044B \u043F\u043E \u043A\u0440\u043E\u043C\u043A\u0435/\u0422\u043E\u0447\u0435\u0447\u043D\u044B\u0435 \u0437\u0430\u0443\u0441\u0435\u043D\u0446\u044B/\u0414\u0435\u0444\u0435\u043A\u0442\u044B \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u0418\u043C\u0435\u0435\u0442 \u0444\u043E\u0440\u043C\u0443 \u043B\u0435\u0437\u0432\u0438\u044F (\u043E\u0441\u0442\u0440\u0443\u044E \u043A\u0440\u043E\u043C\u043A\u0443); \u043F\u0440\u0438 \u043F\u0440\u0438\u043A\u043E\u0441\u043D\u043E\u0432\u0435\u043D\u0438\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430 \u0442\u0440\u0430\u0432\u043C\u0430. \u041E\u0441\u0442\u0440\u0430\u044F \u043A\u0440\u043E\u043C\u043A\u0430, \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0449\u0430\u044F \u0441\u0435\u0440\u044C\u0435\u0437\u043D\u0443\u044E \u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0442\u0440\u0430\u0432\u043C\u0438...",
      "50 \u0431.: \u041A\u0440\u043E\u043C\u043A\u0430 \u0438\u043C\u0435\u0435\u0442 \u0437\u0430\u0443\u0441\u0435\u043D\u0446\u044B, \u0438 \u043F\u0440\u0438 \u0441\u0438\u043B\u044C\u043D\u043E\u043C \u0443\u0434\u0430\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0442\u0440\u0430\u0432\u043C\u0443.",
      "30 \u0431.: \u042F\u0432\u043D\u044B\u0435 \u0437\u0430\u0443\u0441\u0435\u043D\u0446\u044B \u043D\u0430 \u043A\u0440\u043E\u043C\u043A\u0435.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043A\u043E\u043D\u0442\u0443\u0440\u0430 (\u043B\u0438\u043D\u0438\u0438 \u0440\u0430\u0437\u044A\u0451\u043C\u0430)."
    ]
  },
  {
    code: "C9",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043D\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u044C",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041B\u044E\u0431\u044B\u0435 \u0441\u043B\u0443\u0447\u0430\u0438 \u043D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043E\u0442\u043A\u0430\u0437\u0443 \u0442\u0440\u0430\u043D...",
      "100 \u0431.: \u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430 /\u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0438\u0435, \u0432\u043B\u0438\u044F\u044E\u0449\u0435\u0435 \u043D\u0430 \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438.",
      "50 \u0431.: \u041B\u0435\u0433\u043A\u043E \u0437\u0430\u043C\u0435\u0442\u043D\u0430\u044F, \u043E\u0447\u0435\u0432\u0438\u0434\u043D\u0430\u044F \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430/\u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0438\u0435.",
      "30 \u0431.: \u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430 \u0438\u043B\u0438 \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F, \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u043C\u043E\u0435 \u043F\u0440\u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u0443\u0441\u0438\u043B\u0438\u044F."
    ]
  },
  {
    code: "C10",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F/\u0418\u0437\u0433\u0438\u0431/\u0412\u043E\u043B\u043D\u0430",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u043E\u0442\u0447\u0435\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043D\u0435\u0432\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u043C \u0433\u043B\u0430\u0437\u043E\u043C.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F.; \u041E\u0447\u0435\u0432\u0438\u0434\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u043E\u0442\u0447\u0435\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043D\u0435\u0432\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u043C \u0433\u043B\u0430\u0437\u043E\u043C.",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0437\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u043F\u0440\u0438 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u043C \u043E\u0441\u043C\u043E\u0442\u0440\u0435.; \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435."
    ]
  },
  {
    code: "C11",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0437\u0430\u0442\u044F\u0436\u043A\u0430/\u0441\u0440\u044B\u0432 \u0440\u0435\u0437\u044C\u0431\u044B",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u0432\u0430\u0436\u043D\u044B\u0445 \u0431\u043E\u043B\u0442\u043E\u0432 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u043E\u0433\u043E \u0431\u043E\u043B\u0442\u0430 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043A\u043E\u043B\u0435\u0441\u0430, \u0431\u043E\u043B\u0442\u043E\u0432 \u043F\u0435\u0442\u0435\u043B\u044C \u0434\u0432\u0435\u0440\u0435\u0439, \u043A\u0430\u043F\u043E\u0442\u0430 \u0438 \u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A\u0430.",
      "50 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u0431\u043E\u043B\u0442\u043E\u0432 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0431\u043E\u043B\u0442\u043E\u0432 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0445 \u0434\u0435\u043A\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 (\u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u0431\u043E\u043B\u0442\u043E\u0432 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A\u0430 \u043D\u0430 \u043A\u0440\u044B...",
      "30 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u043E\u0431\u044B\u0447\u043D\u043E\u0433\u043E \u0432\u0438\u043D\u0442\u0430 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0432\u0438\u043D\u0442 \u043D\u0430 \u043F\u043E\u0434\u043A\u0440\u044B\u043B\u043A\u0430\u0445 \u043A\u043E\u043B\u0435\u0441\u043D\u043E\u0439 \u0430\u0440\u043A\u0438 \u043D\u0435 \u0437\u0430\u0442\u044F\u043D\u0443\u0442 \u0438\u043B\u0438 \u0437\u0430\u0442\u044F\u043D\u0443\u0442 \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E)."
    ]
  },
  {
    code: "C12",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435/\u041A\u043E\u0440\u043E\u0431\u043B\u0435\u043D\u0438\u0435",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0434\u0435\u0444\u0435\u043A\u0442: \u043D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u043A\u043E\u0440\u043E\u0431\u043B\u0435\u043D\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438, \u0438\u043C\u0435\u044E\u0449\u0435\u0435 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E \u043F\u043B\u043E\u0445\u043E\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434. \u0414\u0435\u0444\u0435\u043A\u0442 \u0442\u0440\u0443\u0434\u043D\u043E\u0443\u0441\u0442\u0440\u0430\u043D\u0438\u043C, ...",
      "30 \u0431.: \u041D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u043A\u043E\u0440\u043E\u0431\u043B\u0435\u043D\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u043C \u043E\u0441\u043C\u043E\u0442\u0440\u0435 \u0438 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0438\u044F.",
      "10 \u0431.: \u041D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u043A\u043E\u0440\u043E\u0431\u043B\u0435\u043D\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u043C \u0438 \u043E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0443\u0441..."
    ]
  },
  {
    code: "C13",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0420\u0430\u0437\u043D\u0438\u0446\u0430 \u0432 \u0437\u0430\u0437\u043E\u0440\u0430\u0445 (\u0431\u043E\u043B\u044C\u0448\u0430\u044F/\u043C\u0430\u043B\u0430\u044F/\u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u0430\u044F)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0417\u0430\u0437\u043E\u0440 \u2265 100 % \u0434\u043E\u043F\u0443\u0441\u043A\u0430.; \u0417\u0430\u0437\u043E\u0440 \u2265 150 % \u0434\u043E\u043F\u0443\u0441\u043A\u0430.",
      "30 \u0431.: \u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0437\u043E\u0440\u0430 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B DTS \u0441 \u044F\u0432\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0432\u043D\u0435\u0448\u043D\u0438\u043C \u0432\u0438\u0434\u043E\u043C.",
      "10 \u0431.: \u0421\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 DTS, \u043D\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E."
    ]
  },
  {
    code: "C14",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0420\u0430\u0437\u043D\u0438\u0446\u0430 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u043D\u043E\u0441\u0442\u0438",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0434\u043E\u043F\u0443\u0441\u043A\u0430 DTS \u0432 150%; \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0434\u043E\u043F\u0443\u0441\u043A\u0430 DTS \u0432 200%",
      "30 \u0431.: \u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0437\u043E\u0440\u0430 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B DTS \u0441 \u044F\u0432\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0432\u043D\u0435\u0448\u043D\u0438\u043C \u0432\u0438\u0434\u043E\u043C.",
      "10 \u0431.: \u0421\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043E\u043F\u0443\u0441\u043A\u0443 DTS, \u043D\u043E \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E."
    ]
  },
  {
    code: "C15",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u0441\u043E\u043E\u0441\u043D\u043E\u0441\u0442\u044C",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0411\u043E\u043B\u0435\u0435 2.0 mm; \u0411\u043E\u043B\u0435\u0435 3 mm",
      "30 \u0431.: 1.0\uFF5E2.0 mm; 1.5\uFF5E3 mm",
      "10 \u0431.: \u041C\u0435\u043D\u0435\u0435 1.0 mm; \u041C\u0435\u043D\u0435\u0435 1.5 mm"
    ]
  },
  {
    code: "C16",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0426\u0430\u0440\u0430\u043F\u0438\u043D\u044B/\u0441\u043A\u043E\u043B\u044B/\u0432\u043C\u044F\u0442\u0438\u043D\u044B",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0414\u043B\u0438\u043D\u0430 >10 \u043C\u043C.; \u0414\u043B\u0438\u043D\u0430 >5 \u043C\u043C.",
      "30 \u0431.: \u0414\u043B\u0438\u043D\u0430 3\u201310 \u043C\u043C; \u0414\u043B\u0438\u043D\u0430 1,5\u20135 \u043C\u043C",
      "10 \u0431.: \u0414\u043B\u0438\u043D\u0430 <3 mm; \u0414\u043B\u0438\u043D\u0430 1.0 \u2013 1.5 mm"
    ]
  },
  {
    code: "C17",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041C\u043E\u0440\u0449\u0438\u043D\u044B/\u0421\u043A\u043B\u0430\u0434\u043A\u0438",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0435 \u043C\u043E\u0440\u0449\u0438\u043D\u044B/\u0441\u043A\u043B\u0430\u0434\u043A\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0414\u0435\u0442\u0430\u043B\u0438 \u043F\u043E\u0434\u043B\u0435\u0436\u0430\u0442 \u0437\u0430\u043C\u0435\u043D\u0435.",
      "30 \u0431.: \u042F\u0432\u043D\u044B\u0435 \u043C\u043E\u0440\u0449\u0438\u043D\u044B/\u0441\u043A\u043B\u0430\u0434\u043A\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0422\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043C\u043E\u0440\u0449\u0438\u043D\u044B/\u0441\u043A\u043B\u0430\u0434\u043A\u0438, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C. \u041C\u043E\u0440\u0449\u0438\u043D\u044B (\u0441\u043A\u043B\u0430\u0434\u043A\u0438), \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0417\u0430\u043C\u0435\u0442\u043D\u043E \u0434\u043B\u044F..."
    ]
  },
  {
    code: "C18",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041F\u0435\u0440\u0435\u043A\u043E\u0441/\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u043E\u0442 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F/\u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041F\u0435\u0440\u0435\u043A\u043E\u0441, \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u043E\u0442 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043E\u0442\u043A\u0430\u0437\u0443 \u0444\u0443\u043D\u043A\u0446\u0438\u0438.; \u0414\u0435\u0442\u0430\u043B\u0438 ...",
      "50 \u0431.: \u0417\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043E\u0441 / \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u043E\u0442 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F / \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043E\u0441, \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043E\u0441, \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0417\u0430\u043C\u0435\u0442\u043D\u043E \u0434\u043B\u044F \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439."
    ]
  },
  {
    code: "C19",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041E\u0442\u0441\u043B\u043E\u0435\u043D\u0438\u0435/\u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0438\u0435 \u0430\u0434\u0433\u0435\u0437\u0438\u0438",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u0420\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442\u043D\u044B\u0435 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0438 \u043E\u0442\u043A\u043B\u0435\u0438\u043B\u0438\u0441\u044C (\u0434\u0435\u0442\u0430\u043B\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442).",
      "100 \u0431.: \u041E\u0442\u043A\u043B\u0435\u0438\u0432\u0430\u043D\u0438\u0435 \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 (\u0434\u0435\u0442\u0430\u043B\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442). \u0411\u043E\u043B\u0435\u0435 50% \u043A\u043B\u0435\u0435\u0432\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442\u043D\u043E\u0439 \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u0438 \u043E\u0442\u0441\u043B\u043E\u0438\u043B\u043E\u0441\u044C (\u0440\u0438\u0441\u043A \u043E\u0442\u043F\u0430\u0434\u0435\u043D\u0438\u044F).",
      "50 \u0431.: \u041C\u0435\u043D\u0435\u0435 50% \u043A\u043B\u0435\u0435\u0432\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043E\u0442\u0441\u043B\u043E\u0438\u043B\u043E\u0441\u044C (\u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C).",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u0441\u043B\u043E\u0435\u043D\u0438\u0435 (\u043D\u0435\u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C)."
    ]
  },
  {
    code: "C20",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0422\u0440\u0435\u0441\u043D\u0443\u0442\u043E/\u0440\u0430\u0437\u0431\u0438\u0442\u043E/\u043F\u043E\u0440\u0435\u0437",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u042F\u0432\u043D\u043E \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0440\u0430\u0441\u0442\u0440\u0435\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435/\u0442\u0440\u0435\u0449\u0438\u043D\u044B/\u0440\u0430\u0437\u0440\u044B\u0432\u044B \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0435\u0442\u0430\u043B\u044F\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u0441\u0435\u0440\u044C\u0435\u0437\u043D\u043E \u043F\u043E\u0432\u043B\u0438\u044F\u0442\u044C \u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430...",
      "50 \u0431.: \u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0431\u043E\u043B\u0435\u0435 50% \u043E\u0442 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0434\u0435\u0442\u0430\u043B\u0438 \u0432 \u043D\u0435\u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0437\u043E\u043D\u0430\u0445.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u043C\u0435\u043D\u0435\u0435 50% \u043E\u0442 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043D\u0435\u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0434\u0435\u0442\u0430\u043B\u0438 \u0432 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043C\u0435\u0441\u0442\u0430\u0445 \u0438\u043B\u0438 \u0442\u0440\u0443\u0434\u043D\u043E\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0435 \u0434\u043B\u044F \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0438\u044F.; \u0422\u0440\u0435..."
    ]
  },
  {
    code: "C21",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0421\u0442\u0430\u0440\u0435\u043D\u0438\u0435/\u041F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438 (\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432)",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432\u0430\u044E\u0449\u0438\u0445 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C, \u043E\u0431\u043E\u043B\u043E\u0447\u0435\u043A \u0436\u0433\u0443\u0442\u043E\u0432 \u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432 \u0438 \u0442.\u0434. \u0414\u0435\u0442\u0430\u043B\u0438, \u043F\u043E\u0434\u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0435 \u043F\u043E\u0434 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D...",
      "100 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0437\u043E\u043D \u043F\u043E\u0434\u0432\u0435\u0440\u0433\u043B\u0438\u0441\u044C \u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u043C\u0443 \u0441\u0442\u0430\u0440\u0435\u043D\u0438\u044E/\u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u044E \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438, \u0447\u0442\u043E \u0441\u0435\u0440\u044C\u0435\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E \u043F\u043E\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0435\u043C.",
      "50 \u0431.: \u0421\u0442\u0430\u0440\u0435\u043D\u0438\u0435/\u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u0438 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u041E\u0431\u0449\u0435\u0435 \u0438 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0441\u0442\u0430\u0440\u0435\u043D\u0438\u0435/\u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438, \u043D\u0435 \u0432\u043B\u0438\u044F\u044E\u0449\u0435\u0435 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C.; \u041F\u0440\u0438 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0438\u0438 \u2014 \u043F\u043E\u0434\u043B\u0435\u0436\u0438\u0442 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 ..."
    ]
  },
  {
    code: "C22",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B / \u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0435 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u044F",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434 \u0438 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0435 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u044F.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430, \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u0430 \u0438 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0445 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0439.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430, \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u0430 \u0438 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0445 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0439."
    ]
  },
  {
    code: "C23",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434 (\u0433\u0440\u0443\u0431\u0430\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0430)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434 (\u0433\u0440\u0443\u0431\u0430\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u041E\u0447\u0435\u0432\u0438\u0434\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442 (\u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u0430).",
      "10 \u0431.: \u041E\u0447\u0435\u0432\u0438\u0434\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0442\u0440\u0443\u0434\u043D\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C.; \u0417\u0430\u043C\u0435\u0442\u043D\u043E \u0434\u043B\u044F \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439."
    ]
  },
  {
    code: "C24",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041F\u044F\u0442\u043D\u0430 / \u0441\u043B\u0435\u0434\u044B / \u0442\u043E\u0447\u043A\u0438 (\u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 / \u0441\u043B\u0435\u0434\u044B / \u0442\u043E\u0447\u043A\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 / \u0441\u043B\u0435\u0434\u044B / \u0442\u043E\u0447\u043A\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 / \u0441\u043B\u0435\u0434\u044B / \u0442\u043E\u0447\u043A\u0438.; \u0422\u0440\u0443\u0434\u043D\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435."
    ]
  },
  {
    code: "C25",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 / \u043D\u0435\u043D\u0430\u0434\u0435\u0436\u043D\u0430\u044F \u0444\u0438\u043A\u0441\u0430\u0446\u0438\u044F / \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0437\u0430\u0449\u0435\u043B\u043A\u0438 (\u0444\u0438\u043A\u0441\u0430\u0442\u043E\u0440\u0430)",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u041E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435, \u043D\u0435\u043D\u0430\u0434\u0435\u0436\u043D\u0430\u044F \u0444\u0438\u043A\u0441\u0430\u0446\u0438\u044F \u0438\u043B\u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u044E\u0449\u0435\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 (\u043A\u043B\u0438\u043F\u0441\u044B/\u0437\u0430\u0449\u0435\u043B\u043A\u0438), \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044E \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0434\u0435\u0442...",
      "30 \u0431.: \u041E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435, \u043D\u0435\u043D\u0430\u0434\u0435\u0436\u043D\u0430\u044F \u0444\u0438\u043A\u0441\u0430\u0446\u0438\u044F \u0438\u043B\u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u044E\u0449\u0435\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 (\u043A\u043B\u0438\u043F\u0441\u044B/\u0437\u0430\u0449\u0435\u043B\u043A\u0438).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "C26",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u041A\u0430\u0441\u0430\u043D\u0438\u0435/\u043A\u043E\u043D\u0442\u0430\u043A\u0442/\u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u044B\u0439 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u0437\u043E\u0440",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0441 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u043C\u0438\u0441\u044F \u0438\u043B\u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u044B\u043C\u0438 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430\u043C\u0438, \u0441\u0435\u0440\u044C\u0435\u0437\u043D\u043E \u0437\u0430\u0442\u0440\u0443\u0434\u043D\u044F\u044E\u0449\u0430\u044F \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E. \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u0441 \u043A\u0443\u0437\u043E\u0432\u043D\u044B\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C,...",
      "50 \u0431.: \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u043C\u0438 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0439 \u043E\u0442\u0434\u0435\u043B\u043A\u0438, \u043F\u0440\u0438\u0432\u0435\u0434\u0448\u0435\u0435 \u043A \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044E \u043B\u0430\u043A\u043E\u043A\u0440\u0430\u0441\u043E\u0447\u043D\u043E\u0433\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F.",
      "30 \u0431.: \u041A\u0430\u0441\u0430\u043D\u0438\u0435/\u043A\u043E\u043D\u0442\u0430\u043A\u0442 \u043C\u0435\u0436\u0434\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u043C\u0438 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0439 \u043E\u0442\u0434\u0435\u043B\u043A\u0438 \u0438 \u043A\u0443\u0437\u043E\u0432\u043D\u044B\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C \u0431\u0435\u0437 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043B\u0430\u043A\u043E\u043A\u0440\u0430\u0441\u043E\u0447\u043D\u043E\u0433\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F.",
      "10 \u0431.: \u041A\u0430\u0441\u0430\u043D\u0438\u0435/\u043A\u043E\u043D\u0442\u0430\u043A\u0442 \u043C\u0435\u0436\u0434\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u043C\u0438 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0439 \u043E\u0442\u0434\u0435\u043B\u043A\u0438 \u0431\u0435\u0437 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043B\u0430\u043A\u043E\u043A\u0440\u0430\u0441\u043E\u0447\u043D\u043E\u0433\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F."
    ]
  },
  {
    code: "C27",
    zone: "C",
    category: "Exterior",
    categoryRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    title: "\u0417\u0430\u043F\u0430\u0441\u043D\u044B\u0435 \u0447\u0430\u0441\u0442\u0438/\u0434\u0435\u0442\u0430\u043B\u0438 \u043D\u0430 \u0437\u0430\u043C\u0435\u043D\u0443",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: \u0417\u0430\u043C\u0435\u043D\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u0430\u044F \u0441 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C\u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438/\u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u043F\u0440\u0435\u0434\u043F\u0438\u0441\u0430\u043D\u0438\u044F\u043C\u0438 (\u0444\u0430\u0440\u0430/\u0437\u0430\u0434\u043D\u0438\u0439 \u0444\u043E\u043D\u0430\u0440\u044C).; \u041D\u0430 \u044D\u0442\u0430\u043F\u0435 \u043D\u043E\u0432\u044B\u0445 \u0438\u0437\u0434\u0435...",
      "100 \u0431.: \u041E\u0431\u0449\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438, \u043A\u0440\u0443\u043F\u043D\u044B\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B (\u0431\u0430\u043C\u043F\u0435\u0440\u044B \u0438 \u0442.\u0434.).",
      "50 \u0431.: \u041F\u0440\u043E\u0447\u0438\u0435 \u0437\u0430\u043F\u0430\u0441\u043D\u044B\u0435 \u0447\u0430\u0441\u0442\u0438 (\u043C\u0435\u043B\u043A\u0438\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B, \u0434\u0435\u043A\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u0438 \u0438 \u0442.\u0434.)."
    ]
  },
  {
    code: "D1",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u043E\u0434\u043D\u043E\u0440\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",
    scores: [
      50,
      30
    ],
    hints: [
      "30 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0443\u0437\u043B\u044B \u0431\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B.",
      "50 \u0431.: \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B.",
      "30 \u0431.: \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F \u0432 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430\u0445 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B, \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0438, \u0441\u043B\u043E\u0438\u0441\u0442\u043E\u0441\u0442\u0438 \u0438\u043B\u0438 \u0446\u0432\u0435\u0442\u0435, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C."
    ]
  },
  {
    code: "D2",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 / \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0432 \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0439 \u043E\u0440\u0438\u0435\u043D\u0442\u0430\u0446\u0438\u0438",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0438\u043B\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u043E\u0442\u043A\u0430\u0437\u0443 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0433\u043E \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u0430. \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043F\u043E...",
      "100 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 (\u043F\u0435\u0440\u0435\u043F\u0443\u0442\u0430\u043D\u043D\u0430\u044F \u0438\u043B\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F), \u0438\u0437-\u0437\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0435 \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u043E \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435...",
      "50 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 (\u043F\u0435\u0440\u0435\u043F\u0443\u0442\u0430\u043D\u043D\u0430\u044F \u0438\u043B\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F) \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432, \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C. \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442...",
      "30 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0438\u043B\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u043C\u0435\u043B\u043A\u0438\u0445 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432: \u043A\u043B\u0438\u043F\u0441, \u0444\u0438\u043A\u0441\u0430\u0442\u043E\u0440\u043E\u0432, \u0432\u0438\u043D\u0442\u043E\u0432, \u0431\u043E\u043B\u0442\u043E\u0432, \u0433\u0430\u0435\u043A, \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0445 \u0431\u0443\u0444\u0435\u0440\u043E\u0432, \u0443..."
    ]
  },
  {
    code: "D3",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 / \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 / \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438, \u043E\u0442\u043D\u043E\u0441\u044F\u0449\u0438\u0435\u0441\u044F \u043A \u0432\u0430\u0436\u043D\u044B\u043C \u0443\u0437\u043B\u0430\u043C \u0438 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430\u043C \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438. \u041F\u0440\u043E\u043F\u0443\u0441\u043A / \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043A\u043E\u0442\u043E\u0440\u043E...",
      "100 \u0431.: \u041F\u0440\u043E\u043F\u0443\u0441\u043A / \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0438\u0437-\u0437\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0435 \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u043E \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u043C \u043B\u0438\u0431\u043E \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F \u0441...",
      "50 \u0431.: \u041F\u0440\u043E\u043F\u0443\u0441\u043A / \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C. \u041F\u0440\u043E\u043F\u0443\u0441\u043A / \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u043E\u0435...",
      "30 \u0431.: \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 (\u043F\u0440\u043E\u043F\u0443\u0441\u043A) \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u043C\u0435\u043B\u043A\u0438\u0445 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432: \u043A\u043B\u0438\u043F\u0441, \u0444\u0438\u043A\u0441\u0430\u0442\u043E\u0440\u043E\u0432, \u0432\u0438\u043D\u0442\u043E\u0432, \u0431\u043E\u043B\u0442\u043E\u0432, \u0433\u0430\u0435\u043A, \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0445 \u0431\u0443\u0444\u0435\u0440\u043E\u0432, \u0443\u043F\u043B\u043E\u0442\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043F..."
    ]
  },
  {
    code: "D4",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0443\u0437\u044B\u0440\u0435\u0439",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u0434\u0435\u0444\u0435\u043A\u0442 \u043E\u0431\u0440\u0430\u0437\u0443\u044E\u0442\u0441\u044F \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0438\u043B\u0438 d > 3 \u043C\u043C.; \u041F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u0434\u0435\u0444\u0435\u043A\u0442 \u043E\u0431\u0440\u0430\u0437\u0443\u044E\u0442\u0441\u044F \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0438\u043B\u0438 d > 5 \u043C\u043C.",
      "50 \u0431.: \u041F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u0434\u0435\u0444\u0435\u043A\u0442 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u043D\u0435 \u043E\u0431\u0440\u0430\u0437\u0443\u044E\u0442\u0441\u044F \u0438\u043B\u0438 d > 1,5 \u043C\u043C.; \u041F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u0434\u0435\u0444\u0435\u043A\u0442 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u043D\u0435 \u043E\u0431\u0440\u0430\u0437\u0443\u044E\u0442\u0441\u044F \u0438\u043B\u0438 d > 2,5 \u043C\u043C.",
      "30 \u0431.: d > 0,5 \u043C\u043C.; d > 1,5 \u043C\u043C.",
      "10 \u0431.: d\uFF1C 0,5 \u043C\u043C.; d\uFF1C1,5 \u043C\u043C."
    ]
  },
  {
    code: "D5",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0420\u0436\u0430\u0432\u0447\u0438\u043D\u0430 / \u041A\u043E\u0440\u0440\u043E\u0437\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430.; \u041E\u0447\u0435\u043D\u044C \u0437\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430.",
      "50 \u0431.: \u041E\u0447\u0435\u043D\u044C \u0437\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430.; \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u0430.; \u041D\u0435\u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u044B \u0437\u0430\u043C\u0435\u0442\u043D\u043E."
    ]
  },
  {
    code: "D6",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F (\u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430)",
    scores: [
      300,
      100,
      50,
      30,
      10
    ],
    hints: [
      "300 \u0431.: \u041B\u044E\u0431\u044B\u0435 \u0441\u043B\u0443\u0447\u0430\u0438 \u043D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043E\u0442\u043A\u0430\u0437\u0443. \u041F\u043E\u0432...",
      "100 \u0431.: \u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0447\u0430\u0441\u0442\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u0439. \u041B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435, \u044F\u0432\u043D\u043E \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439 (\u0442\u0440\u0435\u0431\u0443\u044E\u0449\u0438\u0435...",
      "50 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0443\u0441\u0442\u0440\u0430\u043D\u044F\u0435\u043C\u044B\u0435 \u0440\u0435\u043C\u043E\u043D\u0442\u043E\u043C.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439."
    ]
  },
  {
    code: "D7",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043E\u0447\u0438\u0441\u0442\u043A\u0430 / \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u0435 / \u043D\u0430\u043B\u0438\u0447\u0438\u0435 \u043C\u0430\u0441\u043B\u044F\u043D\u044B\u0445 \u043F\u044F\u0442\u0435\u043D",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041E\u0447\u0435\u043D\u044C \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u044F, \u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0435 \u0432\u043B\u0430\u0436\u043D\u043E\u0439 \u0442\u0440\u044F\u043F\u043A\u043E\u0439 (\u0441\u0430\u043B\u0444\u0435\u0442\u043A\u043E\u0439).",
      "30 \u0431.: \u042F\u0432\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0441\u0442\u043E\u0439\u043A\u0438\u0435 \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u044F, \u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0435 \u0432\u043B\u0430\u0436\u043D\u043E\u0439 \u0442\u0440\u044F\u043F\u043A\u043E\u0439 \u043F\u0440\u0438 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u043E\u0447\u0438\u0441\u0442\u043A\u0435.; \u0421\u0438\u043B\u044C\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u043E\u0442\u043A...",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0446\u0432\u0435\u0442\u043E\u0432\u043E\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0441\u0442\u043E\u0439\u043A\u0438\u0435 \u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u044F (\u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0435 \u0432\u043B\u0430\u0436\u043D\u043E\u0439 \u0442\u0440\u044F\u043F\u043A\u043E\u0439 \u043F\u0440\u0438 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u043E\u0447\u0438\u0441\u0442\u043A\u0435).; \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0435 ..."
    ]
  },
  {
    code: "D8",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0417\u0430\u0443\u0441\u0435\u043D\u0446\u044B / \u0414\u0435\u0444\u0435\u043A\u0442\u044B \u043F\u0440\u043E\u0444\u0438\u043B\u044F (\u043A\u043E\u043D\u0442\u0443\u0440\u0430)",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041A\u0440\u043E\u043C\u043A\u0430 \u0438\u043C\u0435\u0435\u0442 \u0444\u043E\u0440\u043C\u0443 \u043B\u0435\u0437\u0432\u0438\u044F; \u0434\u0430\u0436\u0435 \u043B\u0435\u0433\u043A\u043E\u0435 \u043F\u0440\u0438\u043A\u043E\u0441\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u0442\u0440\u0430\u0432\u043C\u0435. \u041E\u0441\u0442\u0440\u0430\u044F \u043A\u0440\u043E\u043C\u043A\u0430, \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0449\u0430\u044F \u0441\u0435\u0440\u044C\u0435\u0437\u043D\u0443\u044E \u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C...",
      "50 \u0431.: \u0417\u0430\u0443\u0441\u0435\u043D\u0446\u044B \u043D\u0430 \u0432\u043D\u0435\u0448\u043D\u0435\u0439 \u043A\u0440\u043E\u043C\u043A\u0435; \u043F\u0440\u0438 \u0441\u0438\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u0438\u043A\u043E\u0441\u043D\u043E\u0432\u0435\u043D\u0438\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430 \u0442\u0440\u0430\u0432\u043C\u0430.",
      "30 \u0431.: \u0412\u0438\u0434\u0438\u043C\u044B\u0435 \u043A\u0440\u043E\u043C\u043E\u0447\u043D\u044B\u0435 \u0437\u0430\u0443\u0441\u0435\u043D\u0446\u044B.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043A\u043E\u043D\u0442\u0443\u0440\u0430 (\u043B\u0438\u043D\u0438\u044F \u0440\u0430\u0437\u044A\u0435\u043C\u0430)."
    ]
  },
  {
    code: "D9",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041B\u044E\u0431\u044B\u0435 \u0441\u043B\u0443\u0447\u0430\u0438 \u043D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043E\u0442\u043A\u0430\u0437\u0443). \u041D\u0435...",
      "100 \u0431.: \u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430 \u0438\u043B\u0438 \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0447\u0430\u0441\u0442\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u0439.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u041B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u043E\u0435, \u044F\u0432\u043D\u043E \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u043D\u043E\u0435 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430 \u0438\u043B\u0438 \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430 \u0438\u043B\u0438 \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "D10",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F / \u0418\u0437\u0433\u0438\u0431 / \u0412\u043E\u043B\u043D\u0430",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0432\u0438\u0434\u0438\u043C\u0430\u044F \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u0430\u044F \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u043C\u0430\u044F \u043F\u0440\u0438 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u043C \u043E\u0441\u043C\u043E\u0442\u0440\u0435.; \u042F\u0432\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u0430\u044F \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435.",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043C\u0435\u0442\u0438\u0442\u044C.; \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043C\u0435\u0442\u0438\u0442\u044C."
    ]
  },
  {
    code: "D11",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u0430\u044F \u0437\u0430\u0442\u044F\u0436\u043A\u0430 / \u0421\u043E\u0440\u0432\u0430\u043D\u043D\u0430\u044F \u0440\u0435\u0437\u044C\u0431\u0430",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u0412\u044B\u0445\u043E\u0434 \u0438\u0437 \u0441\u0442\u0440\u043E\u044F \u0431\u043E\u043B\u0442\u043E\u0432\u044B\u0445 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438 \u043F\u043E\u0434\u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0445 \u043F\u043E\u0434 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F.",
      "100 \u0431.: \u0412\u044B\u0445\u043E\u0434 \u0438\u0437 \u0441\u0442\u0440\u043E\u044F \u0432\u0430\u0436\u043D\u044B\u0445 \u0431\u043E\u043B\u0442\u043E\u0432\u044B\u0445 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u043E\u0433\u043E \u0431\u043E\u043B\u0442\u0430 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043A\u043E\u043B\u0435\u0441\u0430, \u0431\u043E\u043B\u0442\u043E\u0432 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043F\u0435\u0442\u0435\u043B\u044C \u0434\u0432\u0435\u0440\u0435\u0439 \u0438 \u043A\u0430\u043F\u043E\u0442\u0430...",
      "50 \u0431.: \u0412\u044B\u0445\u043E\u0434 \u0438\u0437 \u0441\u0442\u0440\u043E\u044F \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u0431\u043E\u043B\u0442\u043E\u0432\u044B\u0445 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0431\u043E\u043B\u0442\u043E\u0432 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0445 \u0434\u0435\u043A\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 (\u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u0431\u043E\u043B\u0442\u043E\u0432 \u043A\u0440\u0435\u043F...",
      "30 \u0431.: \u0412\u044B\u0445\u043E\u0434 \u0438\u0437 \u0441\u0442\u0440\u043E\u044F \u043E\u0431\u044B\u0447\u043D\u044B\u0445 \u0431\u043E\u043B\u0442\u043E\u0432\u044B\u0445 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0432\u0438\u043D\u0442\u0430 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0438 \u043A\u043E\u043B\u0435\u0441\u043D\u043E\u0439 \u0430\u0440\u043A\u0438 \u0438 \u0442.\u043F."
    ]
  },
  {
    code: "D12",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435 / \u041E\u0442\u0445\u043E\u0434 \u043A\u0440\u0430\u044F",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u0445\u043E\u0434 \u0434\u0435\u0442\u0430\u043B\u0438, \u0438\u043C\u0435\u044E\u0449\u0435\u0435 \u044F\u0432\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434; \u0434\u0435\u0444\u0435\u043A\u0442 \u0442\u0440\u0443\u0434\u043D\u043E\u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u043C, \u043D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C ...",
      "30 \u0431.: \u041D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u0445\u043E\u0434 \u0434\u0435\u0442\u0430\u043B\u0438, \u043B\u0435\u0433\u043A\u043E \u0432\u044B\u044F\u0432\u043B\u044F\u0435\u043C\u043E\u0435 \u043F\u0440\u0438 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u043C \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0435 \u0438 \u0442\u0440\u0435\u0431\u0443\u044E\u0449\u0435\u0435 \u0440\u0435\u043C\u043E\u043D\u0442\u0430.; \u041D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C \u0440\u0435\u043C\u043E\u043D\u0442",
      "10 \u0431.: \u041D\u0435\u043F\u043B\u043E\u0442\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u0445\u043E\u0434 \u043A\u0440\u0430\u044F, \u0437\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435 \u0438 \u0438\u043C\u0435\u044E\u0449\u0435\u0435 \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434, \u043D\u043E \u043E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0449\u0435\u0435 \u0443\u0441..."
    ]
  },
  {
    code: "D13",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0420\u0430\u0437\u043B\u0438\u0447\u0438\u0435 \u0432 \u0437\u0430\u0437\u043E\u0440\u0430\u0445 (\u0431\u043E\u043B\u044C\u0448\u043E\u0439/\u043C\u0430\u043B\u044B\u0439/\u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0439)",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041E\u0447\u0435\u043D\u044C \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0437\u043E\u0440\u0430.",
      "50 \u0431.: \u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0437\u043E\u0440\u0430 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B DTS, \u043E\u0442\u0447\u0435\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u043E\u0435 \u043D\u0435\u0432\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u043C \u0433\u043B\u0430\u0437\u043E\u043C.",
      "30 \u0431.: \u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0437\u043E\u0440\u0430 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B DTS, \u0437\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u043F\u0440\u0438 \u043E\u0431\u044B\u0447\u043D\u043E\u043C \u043E\u0441\u043C\u043E\u0442\u0440\u0435.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0437\u043E\u0440\u0430 \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 DTS, \u0441\u043B\u0435\u0433\u043A\u0430 \u0437\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435."
    ]
  },
  {
    code: "D14",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0420\u0430\u0437\u043B\u0438\u0447\u0438\u0435 \u0432 \u043F\u0435\u0440\u0435\u043F\u0430\u0434\u0430\u0445",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041E\u0447\u0435\u043D\u044C \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043F\u0430\u0434 \u0432\u044B\u0441\u043E\u0442.",
      "50 \u0431.: \u041F\u0435\u0440\u0435\u043F\u0430\u0434 \u0432\u044B\u0441\u043E\u0442 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u043C\u0438 DTS, \u043E\u0442\u0447\u0435\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u043D\u0435\u0432\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u043C \u0433\u043B\u0430\u0437\u043E\u043C.",
      "30 \u0431.: \u041F\u0435\u0440\u0435\u043F\u0430\u0434 \u0432\u044B\u0441\u043E\u0442 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u043C\u0438 DTS, \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043F\u0430\u0434 \u0432\u044B\u0441\u043E\u0442 \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 DTS, \u0441\u043B\u0435\u0433\u043A\u0430 \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435."
    ]
  },
  {
    code: "D15",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u0441\u043E\u043E\u0441\u043D\u043E\u0441\u0442\u044C",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0411\u043E\u043B\u0435\u0435 2.5 mm; \u041A\u043B\u0438\u0435\u043D\u0442\u044B \u043D\u0435 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u0438\u043D\u044F\u0442\u044C.",
      "30 \u0431.: 1.5\uFF5E2.5mm; \u0411\u043E\u043B\u0435\u0435 3.0 mm",
      "10 \u0431.: \u041C\u0435\u043D\u0435\u0435 1,0 \u043C\u043C, \u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u044D\u0444\u0444\u0435\u043A\u0442; \u041C\u0435\u043D\u0435\u0435 3.0 mm"
    ]
  },
  {
    code: "D16",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0426\u0430\u0440\u0430\u043F\u0438\u043D\u044B / \u0441\u043A\u043E\u043B\u044B / \u0432\u043C\u044F\u0442\u0438\u043D\u044B (\u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0426\u0430\u0440\u0430\u043F\u0438\u043D\u044B \u0438 \u043F\u043E\u0442\u0435\u0440\u0442\u043E\u0441\u0442\u0438 \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044F\u0445, \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0438\u0437 \u043B\u044E\u0431\u043E\u0433\u043E \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043F\u0440\u0438 \u043F\u043E\u0441\u0430\u0434\u043A\u0435, \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0437\u0430\u043C\u0435\u043D\u044B \u0434\u0435\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D...",
      "30 \u0431.: \u0426\u0430\u0440\u0430\u043F\u0438\u043D\u044B \u0438 \u043F\u043E\u0442\u0435\u0440\u0442\u043E\u0441\u0442\u0438 \u043D\u0430 \u0434\u0435\u0442\u0430\u043B\u044F\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435 \u0438 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0438\u044F.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u043D\u044B\u0435 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B, \u0442\u0440\u0443\u0434\u043D\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043F\u0440\u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0435, \u043A\u0430\u043A \u043F\u0440\u0430\u0432\u0438\u043B\u043E, \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0438\u044F."
    ]
  },
  {
    code: "D17",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0421\u043A\u043B\u0430\u0434\u043A\u0438 / \u0417\u0430\u043B\u043E\u043C\u044B",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421 \u043B\u044E\u0431\u043E\u0433\u043E \u0443\u0433\u043B\u0430 \u0432\u0438\u0434\u043D\u044B \u044F\u0432\u043D\u044B\u0435 \u0441\u043A\u043B\u0430\u0434\u043A\u0438/\u0437\u0430\u043B\u043E\u043C\u044B.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u0421 \u043B\u044E\u0431\u043E\u0433\u043E \u0443\u0433\u043B\u0430 \u0432\u0438\u0434\u043D\u044B \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0441\u043A\u043B\u0430\u0434\u043A\u0438/\u0437\u0430\u043B\u043E\u043C\u044B.; \u0421 \u043B\u044E\u0431\u043E\u0433\u043E \u0443\u0433\u043B\u0430 \u0432\u0438\u0434\u043D\u044B \u044F\u0432\u043D\u044B\u0435 \u0441\u043A\u043B\u0430\u0434\u043A\u0438/\u0437\u0430\u043B\u043E\u043C\u044B.",
      "10 \u0431.: \u041F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u043C \u0443\u0433\u043B\u043E\u043C \u0432\u0438\u0434\u043D\u044B \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0441\u043A\u043B\u0430\u0434\u043A\u0438/\u0437\u0430\u043B\u043E\u043C\u044B.; \u0421 \u043B\u044E\u0431\u043E\u0433\u043E \u0443\u0433\u043B\u0430 \u0432\u0438\u0434\u043D\u044B \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0441\u043A\u043B\u0430\u0434\u043A\u0438/\u0437\u0430\u043B\u043E\u043C\u044B."
    ]
  },
  {
    code: "D18",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041F\u0435\u0440\u0435\u043A\u043E\u0441 / \u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 / \u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F (\u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041F\u0435\u0440\u0435\u043A\u043E\u0441 / \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 / \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043F\u043E\u0442\u0435\u0440\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438. \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043E\u0441 / \u0441\u0435\u0440\u044C\u0435\u0437\u043D...",
      "30 \u0431.: \u042F\u0432\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043E\u0441, \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u0441 \u043B\u044E\u0431\u043E\u0433\u043E \u0440\u0430\u043A\u0443\u0440\u0441\u0430.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043E\u0441, \u0432\u0438\u0434\u0438\u043C\u044B\u0439 \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0417\u0430\u043C\u0435\u0442\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u043C\u0443 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044E, \u043E\u0431\u044B\u0447\u043D\u043E \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u043D\u0435 \u0442\u0440\u0435\u0431\u0443..."
    ]
  },
  {
    code: "D19",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041A\u043E\u043C\u0444\u043E\u0440\u0442 \u0441\u0438\u0434\u0435\u043D\u044C\u044F",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041E\u0449\u0443\u0449\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F \u0434\u043D\u0430 (\u0442\u0435\u043B\u043E \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u043A\u0430\u0441\u0430).\u041E\u0449\u0443\u0449\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u044F \u0438\u043D\u043E\u0440\u043E\u0434\u043D\u043E\u0433\u043E \u0442\u0435\u043B\u0430.",
      "30 \u0431.: \u041E\u0449\u0443\u0449\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F \u0434\u043D\u0430 (\u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u0441\u0430\u043D\u0438\u044F \u0442\u0435\u043B\u043E\u043C \u043A\u0430\u0440\u043A\u0430\u0441\u0430)\u041D\u0435\u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0435 \u0438\u043D\u043E\u0440\u043E\u0434\u043D\u043E\u0433\u043E \u0442\u0435\u043B\u0430\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043A\u043E\u043C\u0444\u043E\u0440\u0442\u0430 \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u0441\u043B\u0435\u0432\u0430 \u0438 ...",
      "10 \u0431.: \u0421\u043B\u0435\u0433\u043A\u0430 \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F \u0434\u043D\u0430 (\u0442\u0435\u043B\u043E \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u043A\u0430\u0441\u0430)\u041B\u0451\u0433\u043A\u043E\u0435 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0435 \u0438\u043D\u043E\u0440\u043E\u0434\u043D\u043E\u0433\u043E \u0442\u0435\u043B\u0430.\u041B\u0451\u0433\u043A\u0438\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442."
    ]
  },
  {
    code: "D20",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041E\u0442\u0441\u043B\u043E\u0435\u043D\u0438\u0435 / \u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0434\u0433\u0435\u0437\u0438\u044F",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041E\u0442\u043A\u043B\u0435\u0438\u0432\u0430\u043D\u0438\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430, \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043A \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435 \u043F\u043E \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C (\u0434\u0435\u0442\u0430\u043B\u044C \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442).",
      "50 \u0431.: \u041E\u0442\u043A\u043B\u0435\u0438\u0432\u0430\u043D\u0438\u0435 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0434\u0435\u0442\u0430\u043B\u0438 (\u0434\u0435\u0442\u0430\u043B\u044C \u0443\u0442\u0435\u0440\u044F\u043D\u0430).\u041E\u0442\u043A\u043B\u0435\u0438\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u043B\u0435\u0435 50% \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0434\u0435\u0442\u0430\u043B\u0438, \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043A \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435 \u043F\u043E \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442...",
      "30 \u0431.: \u041E\u0442\u0441\u043B\u043E\u0435\u043D\u0438\u0435 \u043A\u043B\u0435\u0435\u0432\u043E\u0433\u043E \u0441\u043B\u043E\u044F \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043C\u0435\u043D\u0435\u0435 50% (\u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F).",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u0441\u043B\u043E\u0435\u043D\u0438\u0435 (\u0441\u043B\u043E\u0436\u043D\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C)."
    ]
  },
  {
    code: "D21",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0422\u0440\u0435\u0441\u043D\u0443\u0442\u043E/\u0440\u0430\u0437\u0431\u0438\u0442\u043E/\u043F\u043E\u0440\u0435\u0437",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0412\u0438\u0434\u0438\u043C\u044B\u0435 \u0442\u0440\u0435\u0449\u0438\u043D\u044B/\u0440\u0430\u0441\u043A\u043E\u043B\u044B/\u0438\u0437\u043B\u043E\u043C\u044B \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0435\u0442\u0430\u043B\u044F\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u043F\u043E\u0432\u043B\u0438\u044F\u0442\u044C \u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440...",
      "50 \u0431.: \u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0431\u043E\u043B\u0435\u0435 50% \u043E\u0442 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0434\u0435\u0442\u0430\u043B\u0438 \u0432 \u043D\u0435\u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0437\u043E\u043D\u0430\u0445.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u0435\u043D\u0435\u0435 50% \u043E\u0442 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043D\u0435\u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u0435\u0442\u0430\u043B\u0438; \u0434\u0435\u0442\u0430\u043B\u0438 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u044B \u0432 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043C\u0435\u0441\u0442\u0430\u0445 \u0438\u043B\u0438 \u0438\u0445 \u0442\u0440\u0443\u0434\u043D\u043E \u043E\u0431\u043D\u0430\u0440..."
    ]
  },
  {
    code: "D22",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0421\u0442\u0430\u0440\u0435\u043D\u0438\u0435 / \u041F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438 (\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0442\u0430\u0440\u0435\u043D\u0438\u0435/\u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432\u0430\u044E\u0449\u0438\u0445 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C, \u043E\u0431\u043E\u043B\u043E\u0447\u0435\u043A \u0436\u0433\u0443\u0442\u043E\u0432 \u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432 \u0438 \u0442.\u0434. \u041F\u043E\u0441\u043B\u0435 \u0441\u0442\u0430\u0440\u0435\u043D\u0438\u044F/\u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u044F \u0445\u0440\u0443...",
      "50 \u0431.: \u0421\u0442\u0430\u0440\u0435\u043D\u0438\u0435/\u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u0438 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434.",
      "30 \u0431.: \u041E\u0431\u0449\u0435\u0435 \u0438 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0441\u0442\u0430\u0440\u0435\u043D\u0438\u0435/\u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0445\u0440\u0443\u043F\u043A\u043E\u0441\u0442\u0438, \u043D\u0435 \u0432\u043B\u0438\u044F\u044E\u0449\u0435\u0435 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C."
    ]
  },
  {
    code: "D23",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B / \u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0435 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u044F",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434 \u0438 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0435 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u044F.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430, \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u0430 \u0438 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0445 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0439 \u0434\u0435\u0442\u0430\u043B\u0435\u0439.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430, \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u0430 \u0438 \u0442\u0430\u043A\u0442\u0438\u043B\u044C\u043D\u044B\u0445 \u043E\u0449\u0443\u0449\u0435\u043D\u0438\u0439 \u0434\u0435\u0442\u0430\u043B\u0435\u0439."
    ]
  },
  {
    code: "D24",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434 (\u0433\u0440\u0443\u0431\u0430\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0430)",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0434\u0435\u0444\u0435\u043A\u0442 \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430.",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0434\u0435\u0444\u0435\u043A\u0442 \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0442\u0440\u0443\u0434\u043D\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C.; \u0417\u0430\u043C\u0435\u0442\u043D\u043E \u0434\u043B\u044F \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439."
    ]
  },
  {
    code: "D25",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041F\u044F\u0442\u043D\u0430 / \u0421\u043B\u0435\u0434\u044B / \u0422\u043E\u0447\u043A\u0438 (\u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0446\u0432\u0435\u0442\u0430, \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E \u0432\u043E\u0441\u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u043C\u043E\u0435 \u043A\u0430\u043A \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0446\u0432\u0435\u0442\u0430.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0446\u0432\u0435\u0442\u0430.; \u0422\u0440\u0443\u0434\u043D\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0439."
    ]
  },
  {
    code: "D26",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 / \u043D\u0435\u043D\u0430\u0434\u0435\u0436\u043D\u0430\u044F \u0444\u0438\u043A\u0441\u0430\u0446\u0438\u044F / \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0437\u0430\u0449\u0435\u043B\u043A\u0438 (\u0444\u0438\u043A\u0441\u0430\u0442\u043E\u0440\u0430)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u043E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u044B/\u0438\u043C\u0435\u044E\u0442 \u043D\u0435\u043D\u0430\u0434\u0451\u0436\u043D\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435/\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B, \u0447\u0442\u043E \u043F\u0440\u0438\u0432\u043E\u0434\u0438\u0442 \u043A \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044E \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432 \u0438 \u043F\u043E\u0442\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u043D\u0430\u0440\u0443\u0448...",
      "30 \u0431.: \u041E\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u043D\u044B\u0435, \u043D\u0435\u043D\u0430\u0434\u0451\u0436\u043D\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0451\u043D\u043D\u044B\u0435 \u0438\u043B\u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438 \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u043C\u0435\u0441\u0442\u0430\u0445 \u0438\u0445 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u043D\u0435 \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u044B/\u043D\u0435 \u0438\u043C\u0435\u044E\u0442 \u043F\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F/\u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B, \u043D\u043E \u0431\u0435\u0437 \u0440\u0438\u0441\u043A\u0430 \u043F\u043E\u043C\u0435\u0445 \u0438\u043B\u0438 \u0438\u043D\u043E\u0433\u043E \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F.; \u041B\u0435\u0433..."
    ]
  },
  {
    code: "D27",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u041A\u0430\u0441\u0430\u043D\u0438\u0435/\u043A\u043E\u043D\u0442\u0430\u043A\u0442/\u043C\u0430\u043B\u044B\u0439 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u0437\u043E\u0440",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0412\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u043C\u0438\u0441\u044F/\u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u043C\u0438\u0441\u044F \u0438\u043B\u0438 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u043C\u0438\u0441\u044F \u0434\u0435\u0442\u0430\u043B\u044F\u043C\u0438 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435. \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u0441 \u0434\u0435\u0442\u0430\u043B\u044F\u043C...",
      "50 \u0431.: \u0417\u043E\u043D\u0430 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430 \u043C\u0435\u0436\u0434\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u043C \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \u0438 \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0431\u043E\u043B\u0435\u0435 10 \u043C\u043C. \u041B\u0430\u043A\u043E\u043A\u0440\u0430\u0441\u043E\u0447\u043D\u043E\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435 \u043D\u0435 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u043E, \u043D\u043E \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442 \u043F\u043E...",
      "30 \u0431.: \u0417\u043E\u043D\u0430 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430 \u043C\u0435\u0436\u0434\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u043C \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \u0438 \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u0435\u043D\u0435\u0435 10 \u043C\u043C. \u041D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u043A\u0430\u0441\u0430\u044E\u0442\u0441\u044F/\u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0438\u0440\u0443\u044E\u0442 \u0434\u0440\u0443\u0433 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C."
    ]
  },
  {
    code: "D28",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0417\u0430\u043F\u0430\u0441\u043D\u044B\u0435 \u0447\u0430\u0441\u0442\u0438/\u0434\u0435\u0442\u0430\u043B\u0438 \u043D\u0430 \u0437\u0430\u043C\u0435\u043D\u0443",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0417\u0430\u043C\u0435\u043D\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0441 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C\u044E / \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C\u0438 (\u043F\u0440\u0438\u0431\u043E\u0440\u043D\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u0432 \u0441\u0431\u043E\u0440\u0435, \u0441\u0438\u0434\u0435\u043D\u044C\u044F \u0432 \u0441\u0431\u043E\u0440\u0435, \u043E\u0431\u0438\u0432\u043A\u0430 \u0434\u0432...",
      "50 \u0431.: \u041E\u0431\u0449\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438, \u043A\u0440\u0443\u043F\u043D\u044B\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B (\u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0435 \u0441\u0438\u0434\u0435\u043D\u044C\u0435 \u0438\u043B\u0438 \u0434\u0432\u0435\u0440\u043D\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u0438 \u0442.\u0434.).",
      "30 \u0431.: \u041F\u0440\u043E\u0447\u0438\u0435 \u0437\u0430\u043F\u0430\u0441\u043D\u044B\u0435 \u0447\u0430\u0441\u0442\u0438 (\u043C\u0435\u043B\u043A\u0438\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B, \u0434\u0435\u043A\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u0438 \u0438 \u0442.\u0434.)."
    ]
  },
  {
    code: "D29",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0414\u0435\u0444\u0435\u043A\u0442\u044B \u0441\u0442\u0440\u043E\u0447\u043A\u0438/\u043F\u043B\u0435\u0442\u0435\u043D\u0438\u044F (\u043E\u0431\u0438\u0432\u043A\u0438, \u043E\u0442\u0434\u0435\u043B\u043A\u0438)",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u0420\u0430\u0441\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0441\u0442\u0440\u043E\u0447\u043A\u0438 L >30 \u043C\u043C. \u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B \u043F\u043E\u043B\u043E\u0441/\u043F\u043B\u0435\u0442\u0435\u043D\u0438\u044F: d >20 \u043C\u043C \u0432 \u0434\u0438\u0430\u043C\u0435\u0442\u0440\u0435 \u0438\u043B\u0438 \u043F\u043E \u0434\u043B\u0438\u043D\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0420\u0430\u0441\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0435 \u0448\u0432\u0430, \u0442\u043E\u0440\u0447\u0430\u0449\u0438\u0435 \u043D\u0438\u0442\u043A\u0438 L >15 \u043C\u043C. \u0414\u0435\u0444\u0435\u043A\u0442 \u043F\u043E\u043B\u043E\u0441 / \u043F\u043B\u0435\u0442\u0435\u043D\u0438\u044F d >10 \u043C\u043C \u0432 \u0434\u0438\u0430\u043C\u0435\u0442\u0440\u0435 \u0438\u043B\u0438 \u043F\u043E \u0434\u043B\u0438\u043D\u0435. \u041D\u0435\u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439...",
      "30 \u0431.: \u0420\u0430\u0441\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0435 \u0448\u0432\u0430, \u0442\u043E\u0440\u0447\u0430\u0449\u0438\u0435 \u043D\u0438\u0442\u043A\u0438 L > 5 \u043C\u043C. \u0414\u0435\u0444\u0435\u043A\u0442 \u043F\u043E\u043B\u043E\u0441 / \u043F\u043B\u0435\u0442\u0435\u043D\u0438\u044F d > 5 \u043C\u043C \u0432 \u0434\u0438\u0430\u043C\u0435\u0442\u0440\u0435 \u0438\u043B\u0438 \u043F\u043E \u0434\u043B\u0438\u043D\u0435. \u041D\u0435\u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439...",
      "10 \u0431.: \u0420\u0430\u0441\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0435, \u0442\u043E\u0440\u0447\u0430\u0449\u0438\u0435 \u043D\u0438\u0442\u043A\u0438 < 5 \u043C\u043C.; \u0420\u0430\u0441\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0435 \u0448\u0432\u0430 (\u0432\u044B\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u043D\u0438\u0442\u0438), \u0442\u043E\u0440\u0447\u0430\u0449\u0438\u0435 \u043D\u0438\u0442\u043A\u0438 L < 10 \u043C\u043C."
    ]
  },
  {
    code: "D30",
    zone: "D",
    category: "Interior",
    categoryRu: "\u0421\u0430\u043B\u043E\u043D",
    title: "\u0417\u0430\u043F\u0430\u0445 / \u043F\u043E\u0441\u0442\u043E\u0440\u043E\u043D\u043D\u0438\u0439 \u0437\u0430\u043F\u0430\u0445 / \u043D\u0435\u043F\u0440\u0438\u044F\u0442\u043D\u044B\u0439 \u0437\u0430\u043F\u0430\u0445 / \u0437\u0430\u043F\u0430\u0445 \u0441\u044B\u0440\u043E\u0441\u0442\u0438 (\u043F\u043B\u0435\u0441\u0435\u043D\u0438)",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C\u044B\u0435 \u0438\u043B\u0438 \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0447\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u043E\u0435 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E \u0434\u0435\u0444\u0435\u043A\u0442\u044B.; 6.0",
      "50 \u0431.: \u042D\u0442\u043E \u043D\u0435\u043F\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0432\u044B\u0437\u043E\u0432\u0435\u0442 \u0436\u0430\u043B\u043E\u0431\u044B \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439.; 4.5",
      "30 \u0431.: \u0420\u0430\u0441\u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u044B, \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F\u043C\u0438 (\u0441 \u0442\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0442\u043E\u0447\u043A\u0438 \u0437\u0440\u0435\u043D\u0438\u044F: 30 \u0431\u0430\u043B\u043B\u043E\u0432 \u0437\u0430 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u044B, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043E\u0442\u043B\u0438\u0447\u0430\u044E\u0442\u0441\u044F...",
      "10 \u0431.: 10 \u0431\u0430\u043B\u043B\u043E\u0432 \u0437\u0430 \u043E\u0446\u0435\u043D\u043A\u0438 \u0432 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0435 \u043E\u0442 3,0 \u0434\u043E 3,5.; 3.0"
    ]
  },
  {
    code: "E1",
    zone: "E",
    category: "Electrical",
    categoryRu: "\u0411\u0430\u0437\u043E\u0432\u043E\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
    title: "\u041D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 / \u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C (\u0444\u0443\u043D\u043A\u0446\u0438\u0438)",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0441 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C\u044E, \u043E\u0442\u043A\u0430\u0437\u043E\u043C \u0438\u043B\u0438 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C\u0438 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043D\u0435\u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0435 \u0441\u0442\u043E\u043F-...",
      "100 \u0431.: \u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u0445 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043F\u0440\u0438\u0431\u043E\u0440\u043E\u0432, \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0430\u044F \u043D\u0430 \u0438\u0445 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043D\u0435\u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0435 \u0444\u0430\u0440\u044B).; \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0437\u0430...",
      "50 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u0431\u043E\u0433\u0440\u0435\u0432 \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0445 \u0437\u0435\u0440\u043A\u0430\u043B).; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435."
    ]
  },
  {
    code: "E2",
    zone: "E",
    category: "Electrical",
    categoryRu: "\u0411\u0430\u0437\u043E\u0432\u043E\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
    title: "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B / \u043D\u0435\u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u0441 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C\u044E, \u043E\u0442\u043A\u0430\u0437\u043E\u043C \u0438\u043B\u0438 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C\u0438 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043F\u0440\u0438 \u043F...",
      "100 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F, \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0430\u044F \u043D\u0430 \u0438\u0445 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0437\u0432\u0443\u043A\u043E\u0432\u043E\u0439 \u0441\u0438\u0433\u043D\u0430\u043B \u043F\u043E\u0434\u0430\u0451\u0442\u0441...",
      "50 \u0431.: \u0412\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0438 \u0438\u043D\u043E\u0433\u0434\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F).; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432...",
      "30 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F, \u043D\u0435 \u0432\u043B\u0438\u044F\u044E\u0449\u0430\u044F \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0443\u044E \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043B\u0451\u0433\u043A\u0438\u0439 \u0448\u0443\u043C \u0438\u0437 \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u043E\u0432).; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440..."
    ]
  },
  {
    code: "E3",
    zone: "E",
    category: "Electrical",
    categoryRu: "\u0411\u0430\u0437\u043E\u0432\u043E\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
    title: "\u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C / \u0430\u0432\u0430\u0440\u0438\u0439\u043D\u043E\u0435 \u043E\u043F\u043E\u0432\u0435\u0449\u0435\u043D\u0438\u0435",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u044E\u0449\u0435\u0439 \u0438\u043D\u0434\u0438\u043A\u0430\u0446\u0438\u0438 \u043E \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044F\u0445 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439, \u043E\u0442\u043D\u043E\u0441\u044F\u0449\u0438\u0445\u0441\u044F \u043A \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438...",
      "100 \u0431.: \u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u044E\u0449\u0435\u0439 \u0438\u043D\u0434\u0438\u043A\u0430\u0446\u0438\u0438 \u043E \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044F\u0445 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439, \u043E\u0442\u043D\u043E\u0441\u044F\u0449\u0438\u0445\u0441\u044F \u043A \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C...",
      "50 \u0431.: \u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u044E\u0449\u0435\u0439 \u0438\u043D\u0434\u0438\u043A\u0430\u0446\u0438\u0438 \u043E \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044F\u0445 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E ...",
      "30 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043E \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F.; \u041D\u0438\u0437\u043A\u0438\u0439 ..."
    ]
  },
  {
    code: "E4",
    zone: "E",
    category: "Electrical",
    categoryRu: "\u0411\u0430\u0437\u043E\u0432\u043E\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
    title: "\u0423\u0442\u0435\u0447\u043A\u0430 \u0441\u0432\u0435\u0442\u0430 / \u041D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0442\u0435\u0447\u043A\u0430 \u0441\u0432\u0435\u0442\u0430 / \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0443\u0442\u0435\u0447\u043A\u0430 \u0441\u0432\u0435\u0442\u0430 / \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0443\u0442\u0435\u0447\u043A\u0430 \u0441\u0432\u0435\u0442\u0430 / \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u0430\u044F \u0446\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430."
    ]
  },
  {
    code: "E5",
    zone: "E",
    category: "Electrical",
    categoryRu: "\u0411\u0430\u0437\u043E\u0432\u043E\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F / \u043D\u0435\u043F\u043E\u043D\u044F\u0442\u043D\u0430\u044F \u043B\u043E\u0433\u0438\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u044B \u0444\u0443\u043D\u043A\u0446\u0438\u0439",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u041B\u043E\u0433\u0438\u043A\u0430 \u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430 \u0438\u043B\u0438 \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u0430 \u0434\u043B\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435.",
      "30 \u0431.: \u041D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435, \u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u0430 \u0432 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438 \u0438 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0437\u044B\u0432\u0430\u0442\u044C \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0436\u0430\u043B\u043E\u0431\u044B.; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442..."
    ]
  },
  {
    code: "E6",
    zone: "E",
    category: "Electrical",
    categoryRu: "\u0411\u0430\u0437\u043E\u0432\u043E\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
    title: "\u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 / \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0444\u0443\u043D\u043A\u0446\u0438\u044F\u043C",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F \u043F\u0440\u0435\u0434\u044A\u044F\u0432\u043B\u0435\u043D\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C, \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0435\u0435 \u043A \u0432\u043E\u0437\u043D\u0438\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u044E \u0443\u0433\u0440\u043E\u0437\u044B \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u0438\u043B...",
      "100 \u0431.: \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F, \u043E\u0442\u043D\u0435\u0441\u0451\u043D\u043D\u043E\u0433\u043E \u043A \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u0439 \u0438 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 ...",
      "50 \u0431.: \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043F\u0440\u0435\u0434\u044A\u044F\u0432\u043B\u0435\u043D\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B..."
    ]
  },
  {
    code: "F1",
    zone: "F",
    category: "Multimedia",
    categoryRu: "\u0410\u0443\u0434\u0438\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430",
    title: "\u041D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 / \u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C (\u0444\u0443\u043D\u043A\u0446\u0438\u0438)",
    scores: [
      50
    ],
    hints: [
      "50 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438 \u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u043F\u0440\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u0437\u0430\u0434\u043D\u0438\u043C \u0445\u043E\u0434\u043E\u043C).; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 ..."
    ]
  },
  {
    code: "F2",
    zone: "F",
    category: "Multimedia",
    categoryRu: "\u0410\u0443\u0434\u0438\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430",
    title: "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B / \u043D\u0435\u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043F\u0440\u0438\u0431\u043E\u0440\u043E\u0432 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043D\u0435\u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438).; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435.",
      "30 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043F\u0440\u0438\u0431\u043E\u0440\u043E\u0432, \u043D\u0435 \u0432\u043B\u0438\u044F\u044E\u0449\u0430\u044F \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0443\u044E \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0439 \u043E\u0442\u043A\u043B\u0438\u043A \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 \u0430\u0443\u0434\u0438\u043E\u0434\u0438\u0441\u043F\u043B\u0435\u044F..."
    ]
  },
  {
    code: "F3",
    zone: "F",
    category: "Multimedia",
    categoryRu: "\u0410\u0443\u0434\u0438\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430",
    title: "\u041D\u0430\u043B\u0438\u0447\u0438\u0435 \u0448\u0443\u043C\u0430 / \u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0420\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0449\u0438\u0439, \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u0448\u0443\u043C.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0448\u0443\u043C.",
      "10 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C."
    ]
  },
  {
    code: "F4",
    zone: "F",
    category: "Multimedia",
    categoryRu: "\u0410\u0443\u0434\u0438\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F / \u043D\u0435\u043F\u043E\u043D\u044F\u0442\u043D\u0430\u044F \u043B\u043E\u0433\u0438\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u044B \u0444\u0443\u043D\u043A\u0446\u0438\u0439",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u041B\u043E\u0433\u0438\u043A\u0430 \u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430 \u0438\u043B\u0438 \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u0430 \u0434\u043B\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435.",
      "30 \u0431.: \u041D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435, \u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u0430 \u0432 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0438 \u0438 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0437\u044B\u0432\u0430\u0442\u044C \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0436\u0430\u043B\u043E\u0431\u044B.; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C..."
    ]
  },
  {
    code: "F5",
    zone: "F",
    category: "Multimedia",
    categoryRu: "\u0410\u0443\u0434\u0438\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 / \u043F\u043B\u043E\u0445\u043E\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434 (\u0434\u0438\u0441\u043F\u043B\u0435\u044F)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u0438\u043C\u0432\u043E\u043B\u044B \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u044E\u0442\u0441\u044F \u0441 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0438\u043B\u0438 \u043D\u0435 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E. \u0415\u0441\u043B\u0438 \u044D\u0442\u043E \u043D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0448\u0442\u0440\u0430\u0444\u043D\u044B\u0445 \u0431\u0430...",
      "30 \u0431.: \u041D\u0435\u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0448\u0440\u0438\u0444\u0442\u0430 (\u0433\u0430\u0440\u043D\u0438\u0442\u0443\u0440\u0430, \u0440\u0430\u0437\u043C\u0435\u0440, \u0446\u0432\u0435\u0442 \u0438 \u0442.\u0434.).; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0433\u043E \u043E\u043F\u044B\u0442\u0430.",
      "10 \u0431.: \u041D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u0443\u043A\u0430\u0437\u0430\u0442\u044C, \u0447\u0442\u043E\u0431\u044B \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C; \u043C\u043E\u0433\u0443\u0442 \u0432\u043E\u0437\u043D\u0438\u043A\u043D\u0443\u0442\u044C \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0436\u0430\u043B\u043E\u0431\u044B."
    ]
  },
  {
    code: "F6",
    zone: "F",
    category: "Multimedia",
    categoryRu: "\u0410\u0443\u0434\u0438\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430",
    title: "\u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 / \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0444\u0443\u043D\u043A\u0446\u0438\u044F\u043C",
    scores: [
      100,
      50
    ],
    hints: [
      "100 \u0431.: \u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C \u043F\u043E \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435, \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C \u0438 \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u043C \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430...",
      "50 \u0431.: \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043F\u0440\u0435\u0434\u044A\u044F\u0432\u043B\u0435\u043D\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B..."
    ]
  },
  {
    code: "G1",
    zone: "G",
    category: "ADAS",
    categoryRu: "\u0418\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
    title: "\u041D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 / \u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C (\u0444\u0443\u043D\u043A\u0446\u0438\u0438)",
    scores: [
      100,
      50
    ],
    hints: [
      "100 \u0431.: \u0412\u0441\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u043F\u043E\u043C\u043E\u0449\u0438 \u043F\u0440\u0438 \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0438 \u043D\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u0443\u044E\u0442/\u043D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435.",
      "50 \u0431.: \u041D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u043F\u043E\u043C\u043E\u0449\u0438 \u043F\u0440\u0438 \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0438 \u043D\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u0443\u044E\u0442/\u043D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442.; \u0412\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435."
    ]
  },
  {
    code: "G2",
    zone: "G",
    category: "ADAS",
    categoryRu: "\u0418\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
    title: "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B / \u043D\u0435\u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F, \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0430\u044F \u043D\u0430 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E.; \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C \u0438\u043B\u0438 \u0441\u0435\u0440\u044C\u0451...",
      "50 \u0431.: \u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435.",
      "30 \u0431.: \u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F, \u043D\u0435 \u0432\u043B\u0438\u044F\u044E\u0449\u0430\u044F \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435.; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0433\u043E \u043E\u043F\u044B\u0442\u0430."
    ]
  },
  {
    code: "G3",
    zone: "G",
    category: "ADAS",
    categoryRu: "\u0418\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
    title: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F / \u0441\u0438\u0433\u043D\u0430\u043B\u0430 \u043E \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0439 \u043E \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438 \u0434\u043B\u044F \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0445 \u0438 \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F...",
      "50 \u0431.: \u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043E \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D...",
      "30 \u0431.: \u041D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435, \u043D\u043E \u0432 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0438 \u043C\u043E\u0436\u0435\u0442 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F \u0432\u0432\u043E\u0434\u044F\u0449\u0430\u044F \u0432 \u0437\u0430\u0431\u043B\u0443\u0436\u0434\u0435\u043D\u0438\u0435 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F.; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C..."
    ]
  },
  {
    code: "G4",
    zone: "G",
    category: "ADAS",
    categoryRu: "\u0418\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F / \u043D\u0435\u043F\u043E\u043D\u044F\u0442\u043D\u0430\u044F \u043B\u043E\u0433\u0438\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u044B \u0444\u0443\u043D\u043A\u0446\u0438\u0439",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u041B\u043E\u0433\u0438\u043A\u0430 \u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u0430 \u0438\u043B\u0438 \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u0430 \u0434\u043B\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F.; \u0421\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435.",
      "30 \u0431.: \u041D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435, \u043D\u043E \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u0430 \u0432 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0438 \u0438 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0437\u044B\u0432\u0430\u0442\u044C \u0436\u0430\u043B\u043E\u0431\u044B.; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0433\u043E \u043E\u043F\u044B\u0442\u0430.",
      "10 \u0431.: \u041D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u0443\u043A\u0430\u0437\u0430\u0442\u044C, \u0447\u0442\u043E\u0431\u044B \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C; \u043C\u043E\u0433\u0443\u0442 \u0432\u043E\u0437\u043D\u0438\u043A\u043D\u0443\u0442\u044C \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0436\u0430\u043B\u043E\u0431\u044B.; \u041D\u0438\u0437\u043A\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u0433\u043E \u043E\u043F\u044B\u0442\u0430."
    ]
  },
  {
    code: "G5",
    zone: "G",
    category: "ADAS",
    categoryRu: "\u0418\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
    title: "\u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 / \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0444\u0443\u043D\u043A\u0446\u0438\u044F\u043C",
    scores: [
      100,
      50
    ],
    hints: [
      "100 \u0431.: \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u0438 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0439 \u043F\u0440\u0435\u0434\u044A\u044F\u0432\u043B\u0435\u043D\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F...",
      "50 \u0431.: \u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u0438 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439, \u043D\u0435 \u043E\u0442\u043D\u043E\u0441\u044F\u0449\u0438\u0445\u0441\u044F \u043A \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438, \u043F\u0440\u0435\u0434\u044A\u044F\u0432\u043B\u0435\u043D\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432..."
    ]
  },
  {
    code: "H1",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442 / \u0441\u043B\u0430\u0431\u0430\u044F \u044D\u043B\u0430\u0441\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043A\u043D\u043E\u043F\u043E\u043A, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u0435\u0439)",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438, \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0441\u043F\u0438\u043D\u043A\u0430 \u043B\u0435\u0432\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u0441\u0438\u0434\u0435\u043D\u044C\u044F \u043D\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u0438\u0441\u0445\u043E\u0434...",
      "50 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0447\u0443\u0432\u0441\u0442\u0432\u043E \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442\u0430, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0414\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u044B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043F\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u0437\u0430\u043C\u0435\u0442\u0438\u0442\u044C.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "H2",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u0417\u0430\u0435\u0434\u0430\u043D\u0438\u0435 / \u0437\u0430\u043A\u043B\u0438\u043D\u0438\u0432\u0430\u043D\u0438\u0435 / \u043D\u0435\u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u043E\u0432)",
    scores: [
      100,
      50,
      10
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0449\u0435\u0435 \u0438\u043B\u0438 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0441\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0449\u0435\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0427\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u043E\u0435 \u0438\u043B\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438 (\u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0435\u0435 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E \u0438\u043B\u0438 \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0435\u043D\u0438\u0435).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0432\u0435\u043B\u0438\u043A\u043E \u0438\u043B\u0438 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u043E \u0438 \u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0443\u0441\u0438\u043B\u0438\u044F \u043D\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F\u0445 \u0442\u043E\u0439 \u0436\u0435 \u043C\u043E\u0434\u0435\u043B\u0438.; \u0422\u0440\u0435\u0431\u0443...",
      "10 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0432\u0435\u043B\u0438\u043A\u043E \u0438\u043B\u0438 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u043E, \u0447\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u043E\u0449\u0443\u0449\u0430\u0442\u044C\u0441\u044F \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F\u043C\u0438.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442..."
    ]
  },
  {
    code: "H3",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u0414\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442 / \u041D\u0435\u0443\u0434\u043E\u0431\u0441\u0442\u0432\u043E (\u044D\u0440\u0433\u043E\u043D\u043E\u043C\u0438\u043A\u0430)",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0447\u0443\u0432\u0441\u0442\u0432\u043E \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442\u0430, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430",
      "30 \u0431.: \u0414\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u044B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043F\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438.\u0424\u0443\u043D\u043A\u0446\u0438\u0438 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430 \u0438\u043B\u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u044B ..."
    ]
  },
  {
    code: "H4",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438, \u043E\u0442\u043D\u043E\u0441\u044F\u0449\u0435\u0439\u0441\u044F \u043A \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u0439, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u0430 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u0440\u0435\u043C\u043D...",
      "50 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u0440\u0435\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044E \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 \u0438 \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u0447\u0443\u0432\u0441\u0442\u0432\u043E \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442\u0430, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 ...",
      "30 \u0431.: \u0414\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u044B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043F\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438.\u0415\u0441\u043B\u0438 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u043D\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E..."
    ]
  },
  {
    code: "H5",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u041F\u043B\u043E\u0445\u0430\u044F \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0430 / \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u044B\u0439 \u0445\u043E\u0434 (\u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u0430)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0438 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435...",
      "30 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0438 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0435 \u0438 \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0433\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F.; ...",
      "10 \u0431.: \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "H6",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0432\u0443\u043A / \u043F\u043B\u043E\u0445\u043E\u0435 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0432\u0443\u043A\u0430 / \u0448\u0443\u043C",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u0420\u0435\u0437\u043A\u0438\u0439 (\u043F\u0440\u043E\u043D\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439) \u0437\u0432\u0443\u043A, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E \u0438\u043B\u0438 \u043A\u0440\u0430\u0439\u043D\u0435\u0435 \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0435\u043D\u0438\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041F\u0435\u0440\u0438\u043E\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0448\u0443\u043C\u044B, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E (\u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u044F\u0442 \u2265 3 \u0440\u0430\u0437).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041F\u0435\u0440\u0438\u043E\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0430\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0432\u0443\u043A, \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u041F\u0435\u0440\u0438\u043E\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0430\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C (\u043C\u0435\u043D\u0435\u0435 3 \u0440\u0430\u0437).; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "H7",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u0417\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u043E\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u0435 / \u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u043A\u0440\u044B\u0442\u044C",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u044C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442>50% \u0438\u043B\u0438 \u0443\u0441\u0438\u043B\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442>20%, \u0438 \u0443\u0441\u0438\u043B\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u044B\u043C \u0438\u043B\u0438 \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u044B\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "10 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442\u0438\u043B\u0438 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E \u043F\u043E \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0443\u0441\u0438\u043B\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0434\u0432\u0435\u0440\u0435\u0439).; \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D..."
    ]
  },
  {
    code: "H8",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u0417\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u043E\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u0435 / \u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u044C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "100 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442>50% \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u0435 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442>20%, \u0438 \u0443\u0441\u0438\u043B\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u044B\u043C \u0438\u043B\u0438 \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u044B\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0430 \u0438\u043B\u0438 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u043F\u043E \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043D\u0435\u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u044F \u0432\u0441\u0435\u0445 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0434\u0432\u0435\u0440\u0435\u0439).; \u0422\u0440\u0435\u0431\u043E\u0432\u0430..."
    ]
  },
  {
    code: "H9",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u041D\u0435\u0443\u0434\u043E\u0431\u0441\u0442\u0432\u043E \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438 / \u0417\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u0430\u044F \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0430",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043E\u0442\u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C (\u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "100 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442>50% \u0438\u043B\u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u0430.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430 / \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u0423\u0441\u0438\u043B\u0438\u0435 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442>20%, \u0438 \u0443\u0441\u0438\u043B\u0438\u0435 \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u044B\u043C \u0438\u043B\u0438 \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u044B\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043E\u0432.; \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C."
    ]
  },
  {
    code: "H10",
    zone: "H",
    category: "Controls",
    categoryRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F",
    title: "\u0417\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u043E\u0435 \u0441\u0447\u0438\u0442\u044B\u0432\u0430\u043D\u0438\u0435 (\u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438)",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u0421\u043E\u0437\u0434\u0430\u0451\u0442 \u043E\u0447\u0435\u043D\u044C \u043D\u0435\u043F\u0440\u0438\u044F\u0442\u043D\u044B\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u044D\u0444\u0444\u0435\u043A\u0442 \u0438 \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438.",
      "30 \u0431.: \u041D\u0435\u043F\u0440\u0438\u044F\u0442\u043D\u044B\u0439 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u044D\u0444\u0444\u0435\u043A\u0442, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u043F\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438."
    ]
  },
  {
    code: "I1",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u0420\u0430\u0437\u043B\u0438\u0447\u043D\u044B\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B, \u0432\u044B\u044F\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u043D\u0430 \u0442\u0440\u0443\u0431\u043A\u0430\u0445 \u0438 \u0436\u0433\u0443\u0442\u0430\u0445",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: a, b",
      "50 \u0431.: a, b"
    ]
  },
  {
    code: "I2",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F / \u0418\u0437\u0433\u0438\u0431 / \u0412\u043E\u043B\u043D\u0430",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041E\u0431\u0449\u0430\u044F \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u0434 \u043B\u044E\u0431\u044B\u043C \u0443\u0433\u043B\u043E\u043C.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430.",
      "10 \u0431.: \u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u0434 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D\u043D\u044B\u043C\u0438 \u0443\u0433\u043B\u0430\u043C\u0438.; \u041D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "I3",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F (\u0434\u0435\u0444\u0435\u043A\u0442\u044B \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430)",
    scores: [
      300,
      100,
      50,
      30,
      10
    ],
    hints: [
      "300 \u0431.: \u041B\u044E\u0431\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F, \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u0440\u0435\u0447\u0430\u0449\u0438\u0435 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "100 \u0431.: \u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0435 \u043D\u0430 \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438.\u041B\u0435\u0433\u043A\u043E \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439.\u041C\u043E\u0433\u0443\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u043A\u043E\u0440\u0440\u043E\u0437\u0438\u0438 \u0434\u0435\u0442\u0430\u043B...",
      "50 \u0431.: \u041E\u0447\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439.\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043A\u043E\u0440\u0440\u043E\u0437\u0438\u044E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041E\u0431\u0449\u0438\u0435, \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u0435\u0442\u0430\u043B\u0435\u0439.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "I4",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u0420\u0436\u0430\u0432\u0447\u0438\u043D\u0430 / \u041A\u043E\u0440\u0440\u043E\u0437\u0438\u044F",
    scores: [
      100,
      50,
      30,
      10
    ],
    hints: [
      "100 \u0431.: \u0411\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C; \u0412\u0441\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430",
      "50 \u0431.: \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C. \u0422\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u043A\u0435 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0433\u043E \u0431\u043E\u043B\u0442\u0430; \u0411\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",
      "30 \u0431.: \u041E\u0447\u0435\u043D\u044C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C; \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u043A\u0435 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0433\u043E \u0431\u043E\u043B\u0442\u0430",
      "10 \u0431.: \u041F\u044F\u0442\u043D\u0430 \u0440\u0436\u0430\u0432\u0447\u0438\u043D\u044B, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0435\u0440\u0435\u0442\u044C; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430"
    ]
  },
  {
    code: "I5",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041D\u0435\u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0443\u0440\u043E\u0432\u043D\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0438 / \u0430\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C, \u043E\u0445\u043B\u0430\u0436\u0434\u0430\u044E\u0449\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F, \u043C\u043E\u0442\u043E\u0440\u043D\u043E\u0435 \u043C\u0430\u0441\u043B\u043E, \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0433\u0438\u0434\u0440\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F \u0440\u0443\u043B\u044F, \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u043E\u043D\u043D\u043E\u0435 \u043C\u0430\u0441\u043B\u043E, \u0436\u0438\u0434\u043A\u043E\u0441...",
      "50 \u0431.: \u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C, \u043E\u0445\u043B\u0430\u0436\u0434\u0430\u044E\u0449\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F, \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0433\u0438\u0434\u0440\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F \u0440\u0443\u043B\u044F, \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u044F \u0442\u0443\u0440\u0431\u043E\u043D\u0430\u0433\u043D\u0435\u0442\u0430\u0442\u0435\u043B\u044F ...",
      "30 \u0431.: \u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C, \u043E\u0445\u043B\u0430\u0436\u0434\u0430\u044E\u0449\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F, \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0433\u0438\u0434\u0440\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F \u0440\u0443\u043B\u044F, \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u044F \u0442\u0443\u0440\u0431\u043E\u043D\u0430\u0433\u043D\u0435\u0442\u0430\u0442\u0435\u043B\u044F \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F..."
    ]
  },
  {
    code: "I6",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u0423\u0442\u0435\u0447\u043A\u0430 \u043C\u0430\u0441\u043B\u0430 / \u0445\u043B\u0430\u0434\u0430\u0433\u0435\u043D\u0442\u0430",
    scores: [
      300,
      100,
      50,
      30,
      10
    ],
    hints: [
      "300 \u0431.: \u0423\u0442\u0435\u0447\u043A\u0430 \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0441 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C\u044E, \u0442\u0430\u043A\u0438\u0445 \u043A\u0430\u043A \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0438 \u0442\u043E\u043F\u043B\u0438\u0432\u043E. \u0423\u0442\u0435\u0447\u043A\u0438 \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044C\u044E...",
      "100 \u0431.: \u0423\u0442\u0435\u0447\u043A\u0430 \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0441 \u0441\u0438\u043B\u043E\u0432\u043E\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u043E\u0439, \u0442\u0430\u043A\u0438\u0445 \u043A\u0430\u043A \u043C\u043E\u0442\u043E\u0440\u043D\u043E\u0435 \u043C\u0430\u0441\u043B\u043E, \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u043E\u043D\u043D\u043E\u0435 \u043C\u0430\u0441\u043B\u043E \u0438 \u0442.\u0434.",
      "50 \u0431.: \u0423\u0442\u0435\u0447\u043A\u0438 \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441 \u0432\u0441\u043F\u043E\u043C\u043E\u0433\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u044F\u043C\u0438, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u043C\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u044C \u0438 \u0442.\u043F.",
      "100 \u0431.: \u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0435 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B, \u0441\u043A\u043E\u043B\u044B \u2014 \u043E\u0449\u0443\u0449\u0430\u044E\u0442\u0441\u044F \u043D\u043E\u0433\u0442\u0435\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "I7",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 / \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0432 \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0439 \u043E\u0440\u0438\u0435\u043D\u0442\u0430\u0446\u0438\u0438",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0438\u043B\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0441 \u0432\u0430\u0436\u043D\u044B\u043C\u0438 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430\u043C\u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438. \u041B\u044E\u0431\u0430\u044F \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0438\u043B\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0443\u0441\u0442...",
      "100 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 (\u043D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u043E\u0440\u0438\u0435\u043D\u0442\u0430\u0446\u0438\u044F), \u0438\u0437-\u0437\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u0438\u043B\u0438 \u043D\u0435 \u0445\u043E\u0447\u0435\u0442 ...",
      "50 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 / \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0432 \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u043C \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0438 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043A\u043E\u0442\u043E\u0440\u044B\u0435, \u043A\u0430\u043A \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F, \u0432\u043B\u0438\u044F\u044E\u0442 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435. \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B...",
      "30 \u0431.: \u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 / \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0432 \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u043C \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u043C\u0435\u043B\u043A\u0438\u0445 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0443\u044E\u0449\u0438\u0445: \u043A\u043B\u0438\u043F\u0441\u044B, \u0437\u0430\u0436\u0438\u043C\u044B, \u0432\u0438\u043D\u0442\u044B, \u0431\u043E\u043B\u0442\u044B, \u0433\u0430\u0439\u043A\u0438, ..."
    ]
  },
  {
    code: "I8",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 / \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0434\u0435\u0442\u0430\u043B\u0435\u0439",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0438\u043B\u0438 \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u0441 \u0432\u0430\u0436\u043D\u044B\u043C\u0438 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430\u043C\u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438;\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 / \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u043B\u044E\u0431\u044B\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442...",
      "100 \u0431.: \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 / \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0438\u0437-\u0437\u0430 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u0438\u043B\u0438 \u043E\u0442\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0435\u0433\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F...",
      "50 \u0431.: \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 / \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043A\u043E\u0442\u043E\u0440\u044B\u0435, \u043A\u0430\u043A \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F, \u0432\u043B\u0438\u044F\u044E\u0442 \u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435; \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 / \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E...",
      "30 \u0431.: \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 / \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u043C\u0435\u043B\u043A\u0438\u0445 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0443\u044E\u0449\u0438\u0445: \u043A\u043B\u0438\u043F\u0441\u044B, \u0437\u0430\u0436\u0438\u043C\u044B, \u0432\u0438\u043D\u0442\u044B, \u0431\u043E\u043B\u0442\u044B, \u0433\u0430\u0439\u043A\u0438, \u0430\u043C\u043E\u0440\u0442\u0438\u0437\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B, \u0443..."
    ]
  },
  {
    code: "I9",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u0430\u044F \u0437\u0430\u0442\u044F\u0436\u043A\u0430 / \u0421\u043E\u0440\u0432\u0430\u043D\u043D\u0430\u044F \u0440\u0435\u0437\u044C\u0431\u0430",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u0431\u043E\u043B\u0442\u043E\u0432 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u0438\u043B\u0438 \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0431\u043E\u043B\u0442\u043E\u0432, \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0439 \u043A \u043E\u0442\u043A\u0430\u0437\u0443 \u0422\u0421 \u0438\u043B\u0438 \u0440\u0438\u0441\u043A\u0430\u043C \u043F\u043E \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438.",
      "100 \u0431.: \u041A\u0440\u0443\u0442\u044F\u0449\u0438\u0439 \u043C\u043E\u043C\u0435\u043D\u0442 \u0431\u043E\u043B\u0442\u043E\u0432 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u0438\u043B\u0438 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0445 \u0431\u043E\u043B\u0442\u043E\u0432 \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u226430% \u043E\u0442 \u043D\u0438\u0436\u043D\u0435\u0433\u043E \u043F\u0440\u0435\u0434\u0435\u043B\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u043C\u043E\u043C\u0435\u043D\u0442\u0430;",
      "50 \u0431.: \u041C\u043E\u043C\u0435\u043D\u0442 \u0437\u0430\u0442\u044F\u0436\u043A\u0438 \u0431\u043E\u043B\u0442\u043E\u0432, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u044F\u0432\u043B\u044F\u044E\u0449\u0438\u0445\u0441\u044F \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C\u0438, \u043D\u0438\u0436\u0435 \u043D\u0438\u0436\u043D\u0435\u0433\u043E \u043F\u0440\u0435\u0434\u0435\u043B\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u043C\u043E\u043C\u0435\u043D\u0442\u0430 \u0437\u0430\u0442\u044F\u0436\u043A\u0438 ...",
      "30 \u0431.: - \u041C\u043E\u043C\u0435\u043D\u0442 \u0437\u0430\u0442\u044F\u0436\u043A\u0438 \u0431\u043E\u043B\u0442\u043E\u0432, \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0445 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u044F\u0432\u043B\u044F\u044E\u0449\u0438\u0445\u0441\u044F \u043A\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C\u0438, \u043D\u0438\u0436\u0435 \u043D\u0438\u0436\u043D\u0435\u0433\u043E \u043F\u0440\u0435\u0434\u0435\u043B\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u043C\u043E\u043C\u0435\u043D\u0442\u0430 \u0437\u0430\u0442\u044F\u0436\u043A..."
    ]
  },
  {
    code: "I10",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u0420\u0430\u0441\u0442\u0440\u0435\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435 / \u0422\u0440\u0435\u0449\u0438\u043D\u044B / \u0418\u0437\u043B\u043E\u043C (\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0437\u043E\u043D\u044B \u0438\u043C\u0435\u044E\u0442 \u043E\u0447\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u0442\u0440\u0435\u0449\u0438\u043D\u044B /\u0438\u0437\u043B\u043E\u043C\u044B, \u0447\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u043F\u043E\u0432\u043B\u0438\u044F\u0442\u044C \u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F...",
      "50 \u0431.: \u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0431\u043E\u043B\u0435\u0435 50% \u043E\u0442 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0434\u0435\u0442\u0430\u043B\u0438 \u0432 \u043D\u0435\u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0437\u043E\u043D\u0430\u0445.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430",
      "30 \u0431.: \u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u0435\u043D\u0435\u0435 50% \u043E\u0442 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043D\u0435\u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u0435\u0442\u0430\u043B\u0438; \u0434\u0435\u0442\u0430\u043B\u0438 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u044B \u0432 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043C\u0435\u0441\u0442\u0430\u0445 \u0438\u043B\u0438 \u0438\u0445 \u0442\u0440\u0443\u0434\u043D\u043E \u043E\u0431\u043D\u0430\u0440..."
    ]
  },
  {
    code: "I11",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u0437\u0438\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0437\u0438\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432 \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044E \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0438 \u043F\u043E\u0442\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044E \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C...",
      "50 \u0431.: \u0414\u0435\u0442\u0430\u043B\u044C \u0438\u043C\u0435\u0435\u0442 \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u043B\u044E\u0444\u0442 \u0438\u0437-\u0437\u0430 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F, \u0438 \u0434\u0430\u043D\u043D\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u044C \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0441\u043E\u043F\u0440\u044F\u0436\u0435\u043D\u043D\u044B\u043C\u0438 / \u043E\u043A\u0440\u0443\u0436\u0430\u044E\u0449\u0438\u043C\u0438 \u0434...",
      "30 \u0431.: \u0414\u0435\u0442\u0430\u043B\u044C \u0438\u043C\u0435\u0435\u0442 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0437\u0438\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F, \u043D\u043E \u043F\u0440\u0438 \u044D\u0442\u043E\u043C \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0440\u0438\u0441\u043A \u043A\u0430\u0441\u0430\u043D\u0438\u044F \u0438\u043B\u0438 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442..."
    ]
  },
  {
    code: "I12",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 / \u043D\u0435\u043D\u0430\u0434\u0435\u0436\u043D\u0430\u044F \u0444\u0438\u043A\u0441\u0430\u0446\u0438\u044F / \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0437\u0430\u0449\u0435\u043B\u043A\u0438 (\u0444\u0438\u043A\u0441\u0430\u0442\u043E\u0440\u0430)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0414\u0435\u0442\u0430\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0441\u044F, \u0438\u043C\u0435\u0442\u044C \u043D\u0435\u043D\u0430\u0434\u0451\u0436\u043D\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0431\u044B\u0442\u044C \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B, \u0447\u0442\u043E \u043F\u0440\u0438\u0432\u043E\u0434\u0438\u0442 \u043A \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044E \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432 \u0438 \u043F...",
      "50 \u0431.: \u041A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B \u043C\u043E\u0433\u0443\u0442 \u043E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0441\u044F, \u0438\u043C\u0435\u0442\u044C \u043D\u0435\u043D\u0430\u0434\u0451\u0436\u043D\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u0431\u044B\u0442\u044C \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B \u043E\u043A\u0440\u0443\u0436\u0430\u044E\u0449\u0438\u043C\u0438 \u0434\u0435\u0442\u0430\u043B\u044F\u043C\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u041A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B \u043C\u043E\u0433\u0443\u0442 \u043E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0441\u044F, \u0438\u043C\u0435\u0442\u044C \u043D\u0435\u043D\u0430\u0434\u0451\u0436\u043D\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u0431\u044B\u0442\u044C \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B, \u043D\u043E \u0431\u0435\u0437 \u0440\u0438\u0441\u043A\u0430 \u043A\u0430\u0441\u0430\u043D\u0438\u044F \u0438\u043B\u0438 \u0438\u043D\u043E\u0433\u043E \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E..."
    ]
  },
  {
    code: "I13",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u044E\u0449\u0438\u0435 \u0438 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u044D\u0442\u0438\u043A\u0435\u0442\u043A\u0438 \u043F\u0440\u0438\u043A\u043B\u0435\u0435\u043D\u044B \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u0411\u043E\u043B\u044C\u0448\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u044D\u0442\u0438\u043A\u0435\u0442\u043A\u0438 \u043E\u0442\u043A\u043B\u0435\u0438\u043B\u0430\u0441\u044C. \u0427\u0430\u0441\u0442\u044C \u044D\u0442\u0438\u043A\u0435\u0442\u043A\u0438 \u043D\u0435\u0440\u0430\u0437\u0431\u043E\u0440\u0447\u0438\u0432\u0430, \u0438 \u0435\u0451 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043D\u044F\u0442\u044C. \u042D\u0442\u0438\u043A\u0435\u0442\u043A\u0430 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0430 \u043D\u0435 \u0442\u0430\u043A,...",
      "30 \u0431.: \u041F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u044D\u0442\u0438\u043A\u0435\u0442\u043A\u0438 \u043E\u0442\u043A\u043B\u0435\u0438\u043B\u0430\u0441\u044C. \u0418\u0437-\u0437\u0430 \u0441\u043A\u043B\u0430\u0434\u043E\u043A \u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u043F\u0440\u0438\u0447\u0438\u043D \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0447\u0430\u0441\u0442\u0438 \u043D\u0435\u0440\u0430\u0437\u0431\u043E\u0440\u0447\u0438\u0432\u044B, \u043D\u043E \u0441\u043C\u044B\u0441\u043B \u043F\u043E\u043D\u044F\u0442\u0435\u043D. \u0422\u0440\u0443\u0434\u043D\u043E \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043E..."
    ]
  },
  {
    code: "I14",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u0423\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438 \u0443\u0440\u043E\u0432\u043D\u044F \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0435\u0439 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E (\u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u044B)",
    scores: [
      50,
      30,
      10
    ],
    hints: [
      "50 \u0431.: \u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043C\u0430\u0441\u043B\u0430 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u043E\u043E\u0431\u0449\u0435.; \u041B\u0438\u043D\u0438\u0438 MAX \u0438 MIN \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043D\u0435 \u0432\u0438\u0434\u043D\u044B; \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0438 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u043E\u043E\u0431\u0449\u0435.",
      "30 \u0431.: \u041C\u0430\u0441\u043B\u043E \u043F\u0440\u0438\u043B\u0438\u043F\u0430\u0435\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u043B\u0438\u043D\u0438\u0438 \u0443\u0440\u043E\u0432\u043D\u044F HL, \u0447\u0442\u043E \u0437\u0430\u0442\u0440\u0443\u0434\u043D\u044F\u0435\u0442 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0430 \u043C\u0430\u0441\u043B\u0430; \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043C\u0430\u0441\u043B\u0430, \u043F\u0440\u0438\u043B\u0438\u043F\u0448\u0435\u0435 \u043A \u0449...",
      "10 \u0431.: \u041C\u0430\u0441\u043B\u043E \u043F\u0440\u0438\u043B\u0438\u043F\u0430\u0435\u0442 \u043D\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0435 \u0432\u0434\u0430\u043B\u0438 \u043E\u0442 \u043B\u0438\u043D\u0438\u0438 \u0443\u0440\u043E\u0432\u043D\u044F HL, \u043D\u043E \u044D\u0442\u043E \u043D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0441\u0447\u0438\u0442\u044B\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0430 \u043C\u0430\u0441\u043B\u0430; \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043C\u0430\u0441\u043B\u0430, \u043F\u0440\u0438\u043B\u0438\u043F\u0448..."
    ]
  },
  {
    code: "I15",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u0414\u0435\u0444\u0435\u043A\u0442\u044B \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0445 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0445 (\u043F\u044B\u043B\u0435\u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0445) \u0447\u0435\u0445\u043B\u043E\u0432",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041F\u0440\u0438\u0432\u043E\u0434\u0438\u0442 \u043A \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F\u043C\u0438 \u0438\u043B\u0438 \u0438\u0445 \u043D\u0435\u0436\u0435\u043B\u0430\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0434\u0435\u0444\u0435\u043A\u0442\u043D\u044B\u0439 \u043F\u0440\u043E\u0434\u0443\u043A\u0442; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u043A \u0441\u043C\u0430\u0437\u043A\u0438 \u0438 \u0442\u043E\u043F\u043B\u0438\u0432\u0430 \u0438\u0437-\u0437\u0430 \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0438\u043B\u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0440\u0435\u0437\u0438\u043D\u043E\u0432\u044B\u0445 (\u043F\u044B\u043B\u0435\u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0445) \u0447\u0435\u0445\u043B\u043E\u0432; \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0440\u0430\u0437\u0440\u0443...",
      "30 \u0431.: \u041F\u044B\u043B\u0435\u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0439 \u0447\u0435\u0445\u043E\u043B (\u043A\u0440\u043E\u043C\u0435 \u0442\u0435\u0445, \u0447\u0442\u043E \u043F\u0440\u0435\u0434\u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u044B \u0434\u043B\u044F \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0437\u0430\u0446\u0438\u0438 \u0441\u043C\u0430\u0437\u043A\u0438 \u0438 \u0442\u043E\u043F\u043B\u0438\u0432\u0430) \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "I16",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043E\u0447\u0438\u0441\u0442\u043A\u0430",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041E\u0447\u0435\u043D\u044C \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 (\u0442\u0440\u0443\u0434\u043D\u043E \u0443\u0434\u0430\u043B\u0438\u0442\u044C).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u041E\u0442\u0447\u0451\u0442\u043B\u0438\u0432\u043E \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 (\u0442\u0440\u0443\u0434\u043D\u043E \u0443\u0434\u0430\u043B\u0438\u0442\u044C).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 (\u0442\u0440\u0443\u0434\u043D\u043E \u0443\u0434\u0430\u043B\u0438\u0442\u044C).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "I17",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043D\u0430\u043D\u0435\u0441\u0435\u043D\u0438\u0435 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u043A\u0430 (\u043A\u043B\u0435\u044F) \u043D\u0430 \u0448\u0430\u0441\u0441\u0438",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0411\u043E\u043B\u0435\u0435 1/2 \u043D\u0438\u0436\u043D\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u043A\u0443\u0437\u043E\u0432\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043D\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u043E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u041E\u0442 1/4 \u0434\u043E 1/2 \u043D\u0438\u0436\u043D\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u043A\u0443\u0437\u043E\u0432\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043D\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u043E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041C\u0435\u043D\u0435\u0435 1/4 \u043D\u0438\u0436\u043D\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u043A\u0443\u0437\u043E\u0432\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438 \u043D\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u043E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "I18",
    zone: "I",
    category: "Chassis",
    categoryRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    title: "\u041F\u0440\u043E\u0447\u0438\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u044B \u0432 \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u043C \u043E\u0442\u0441\u0435\u043A\u0435 \u0438 \u0448\u0430\u0441\u0441\u0438",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u0418\u043C\u0435\u044E\u0442\u0441\u044F \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u0438 / \u044F\u0432\u043B\u0435\u043D\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438 \u0438\u043B\u0438 \u043F\u043E\u0432\u043B\u0438\u044F\u0442\u044C \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C.",
      "100 \u0431.: \u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u044F\u0432\u043B\u0435\u043D\u0438\u0435.",
      "50 \u0431.: \u0411\u0440\u043E\u0441\u0430\u044E\u0449\u0435\u0435\u0441\u044F \u0432 \u0433\u043B\u0430\u0437\u0430 \u044F\u0432\u043B\u0435\u043D\u0438\u0435.",
      "30 \u0431.: \u0421\u043B\u0430\u0431\u043E \u0437\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u044F\u0432\u043B\u0435\u043D\u0438\u0435."
    ]
  },
  {
    code: "J1",
    zone: "J",
    category: "Water",
    categoryRu: "\u0413\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C (\u0432\u043E\u0434\u043D\u044B\u0439 \u0442\u0435\u0441\u0442)",
    title: "\u041F\u0440\u043E\u0442\u0435\u0447\u043A\u0430 \u0432\u043E\u0434\u044B / \u0441\u043A\u043E\u043F\u043B\u0435\u043D\u0438\u0435 \u0432\u043E\u0434\u044B",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: \u0411\u043E\u043B\u044C\u0448\u043E\u0435 \u0441\u043A\u043E\u043F\u043B\u0435\u043D\u0438\u0435 \u0432\u043E\u0434\u044B \u0432 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0441\u043A\u043E\u043C \u0441\u0430\u043B\u043E\u043D\u0435 \u0438 \u0431\u0430\u0433\u0430\u0436\u043D\u043E\u043C \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0438 (\u0432 \u0441\u043B\u0443\u0447\u0430\u0435 \u0437\u0430\u0442\u043E\u043F\u043B\u0435\u043D\u0438\u044F \u0432\u043E\u0434\u043E\u0439 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u0434\u043E\u043B\u0436\u043D\u043E ...",
      "100 \u0431.: - \u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435 \u0432\u043E\u0434\u044B \u0432 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u043B\u043E\u043D \u0438 \u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A (\u0432\u043E\u0434\u0430 \u0442\u0435\u0447\u0435\u0442 \u0441\u0442\u0440\u0443\u0435\u0439 \u0438\u043B\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u043E\u0435 \u043A\u0430\u043F\u043B\u0435\u043F\u0430\u0434\u0435\u043D\u0438\u0435). - \u0417\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0441...",
      "50 \u0431.: - \u041F\u0440\u043E\u0442\u0435\u0447\u043A\u0430 \u0432 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u043B\u043E\u043D \u0438 \u0431\u0430\u0433\u0430\u0436\u043D\u0438\u043A (\u0432\u043E\u0434\u0430 \u0432 \u0432\u0438\u0434\u0435 \u043A\u0430\u043F\u0435\u043B\u044C, \u043E\u0447\u0435\u043D\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E). - \u041F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u0434\u0432\u0435\u0440\u0435\u0439, \u0441\u0442\u0435\u043A\u043E\u043B \u0434\u0432\u0435\u0440\u0435\u0439, \u0437\u0430\u0434\u043D\u0435\u0439 \u043A..."
    ]
  },
  {
    code: "K1",
    zone: "K",
    category: "NVH",
    categoryRu: "NVH (\u0428\u0443\u043C, \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C)",
    title: "\u0428\u0443\u043C \u0432\u0435\u0442\u0440\u0430 / \u0441\u0432\u0438\u0441\u0442 \u0432\u0435\u0442\u0440\u0430 (\u0432\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0435 \u0448\u0443\u043C\u044B)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C \u0432\u0435\u0442\u0440\u0430. \u0421\u0432\u0438\u0441\u0442 \u0432\u0435\u0442\u0440\u0430, \u0432\u044B\u0437\u0432\u0430\u043D\u043D\u044B\u0439 \u0443\u0442\u0435\u0447\u043A\u043E\u0439 \u0432\u043E\u0437\u0434\u0443\u0445\u0430.; \u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u044B\u0439 \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C \u0432\u0435\u0442\u0440\u0430. \u0421\u0432\u0438\u0441\u0442 \u0432\u0435\u0442\u0440\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0441\u043B\u044B\u0448...",
      "50 \u0431.: \u0421\u043B\u0435\u0433\u043A\u0430 \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0448\u0443\u043C \u0432\u0435\u0442\u0440\u0430.; \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0448\u0443\u043C \u0432\u0435\u0442\u0440\u0430.",
      "30 \u0431.: \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0448\u0443\u043C \u0432\u0435\u0442\u0440\u0430.; \u041B\u0451\u0433\u043A\u0438\u0439 \u0448\u0443\u043C \u0432\u0435\u0442\u0440\u0430."
    ]
  },
  {
    code: "K2",
    zone: "K",
    category: "NVH",
    categoryRu: "NVH (\u0428\u0443\u043C, \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C)",
    title: "\u0428\u0443\u043C \u043E\u0442 \u0448\u0438\u043D / \u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0439 \u0448\u0443\u043C",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u0438 \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C \u043E\u0442 \u0448\u0438\u043D/\u0434\u043E\u0440\u043E\u0433\u0438, \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0449\u0438\u0439 \u0438\u043B\u0438 \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u0438 \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0448\u0443\u043C \u043E\u0442 \u0448\u0438\u043D/\u0434\u043E\u0440\u043E\u0433\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0421\u043B\u0435\u0433\u043A\u0430 \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0448\u0443\u043C \u043E\u0442 \u0448\u0438\u043D/\u0434\u043E\u0440\u043E\u0433\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "K3",
    zone: "K",
    category: "NVH",
    categoryRu: "NVH (\u0428\u0443\u043C, \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C)",
    title: "\u0423\u0442\u0435\u0447\u043A\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u0441\u0438\u043B\u044C\u043D\u0430\u044F \u0443\u0442\u0435\u0447\u043A\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430, \u043E\u0431\u0434\u0443\u0432\u0430\u044E\u0449\u0430\u044F \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u043E\u0432.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u0438 \u044F\u0432\u043D\u0430\u044F \u0443\u0442\u0435\u0447\u043A\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430, \u043E\u0431\u0434\u0443\u0432\u0430\u044E\u0449\u0430\u044F \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u043E\u0432.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u0438\u043B\u0438 \u043F\u0440\u0435\u0440\u044B\u0432\u0438\u0441\u0442\u0430\u044F \u0441\u043B\u0430\u0431\u0430\u044F \u0443\u0442\u0435\u0447\u043A\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "K4",
    zone: "K",
    category: "NVH",
    categoryRu: "NVH (\u0428\u0443\u043C, \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C)",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0432\u0443\u043A (\u043F\u043E\u0441\u0442\u043E\u0440\u043E\u043D\u043D\u0438\u0439 \u0448\u0443\u043C)",
    scores: [
      50,
      30,
      10
    ],
    hints: []
  },
  {
    code: "K5",
    zone: "K",
    category: "NVH",
    categoryRu: "NVH (\u0428\u0443\u043C, \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C)",
    title: "\u0413\u0443\u043B (\u043D\u0438\u0437\u043A\u043E\u0447\u0430\u0441\u0442\u043E\u0442\u043D\u044B\u0439 \u0448\u0443\u043C, \u0440\u0451\u0432)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0433\u0443\u043B; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430",
      "50 \u0431.: \u041E\u0431\u0449\u0438\u0439 \u0433\u0443\u043B; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442",
      "30 \u0431.: \u041B\u0451\u0433\u043A\u0438\u0439 \u0433\u0443\u043B; \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C"
    ]
  },
  {
    code: "K6",
    zone: "K",
    category: "NVH",
    categoryRu: "NVH (\u0428\u0443\u043C, \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C)",
    title: "\u041D\u0430\u043B\u0438\u0447\u0438\u0435 \u0448\u0443\u043C\u0430 / \u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0441\u0438\u043B\u044C\u043D\u043E \u043C\u0435\u0448\u0430\u044E\u0442 \u0438\u043B\u0438 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439 \u043E\u0431\u0449\u0438\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439 \u0448\u0443\u043C / \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u043A \u0448\u0443\u043C\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u043C\u0435\u0442\u0438\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 / \u043F\u0440\u0438\u0434\u0438\u0440\u0447\u0438\u0432..."
    ]
  },
  {
    code: "L1",
    zone: "L",
    category: "Suspension",
    categoryRu: "\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430",
    title: "\u041D\u0430\u043B\u0438\u0447\u0438\u0435 \u0448\u0443\u043C\u0430 / \u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0441\u0438\u043B\u044C\u043D\u043E \u043C\u0435\u0448\u0430\u044E\u0442 \u0438\u043B\u0438 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0431\u0449\u0438\u0439 \u0433\u0440\u043E\u043C\u043A\u0438\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0421\u043B\u0435\u0433\u043A\u0430 \u0433\u0440\u043E\u043C\u043A\u0438\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "L2",
    zone: "L",
    category: "Suspension",
    categoryRu: "\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430",
    title: "\u0423\u0434\u0430\u0440 (\u0440\u0435\u0437\u043A\u043E\u0435 \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435, \u0441\u0442\u0443\u043A)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 / \u0442\u043E\u043B\u0447\u043E\u043A, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E \u0438\u043B\u0438 \u043A\u0440\u0430\u0439\u043D\u0435\u0435 \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0435\u043D\u0438\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0443\u0434\u0430\u0440, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041B\u0451\u0433\u043A\u0438\u0439 \u0443\u0434\u0430\u0440, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u043E\u0433\u0443\u0442 \u0437\u0430\u043C\u0435\u0442\u0438\u0442\u044C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "M1",
    zone: "M",
    category: "Brakes",
    categoryRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    title: "\u0423\u0441\u0438\u043B\u0438\u0435 \u043F\u0440\u0438 \u043D\u0430\u0436\u0430\u0442\u0438\u0438 \u043D\u0430 \u043F\u0435\u0434\u0430\u043B\u044C \u0442\u043E\u0440\u043C\u043E\u0437\u0430 / \u0435\u0451 \u0445\u043E\u0434",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: - \u0423\u0441\u0438\u043B\u0438\u0435 \u043D\u0430 \u043F\u0435\u0434\u0430\u043B\u0438 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F. - \u041F\u0440\u0438 \u043B\u044E\u0431\u044B\u0445 \u0443\u0441\u043B\u043E\u0432\u0438\u044F\u0445 \u043F\u0435\u0434\u0430\u043B\u044C \u0442\u043E\u0440\u043C\u043E\u0437\u0430 \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u043B\u0430 \u0434\u043E \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u043A\u043E\u043B\u0451\u0441....",
      "100 \u0431.: - \u042F\u0432\u043D\u043E \u0430\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 \u043D\u0430 \u043F\u0435\u0434\u0430\u043B\u0438 / \u0445\u043E\u0434 \u043F\u0435\u0434\u0430\u043B\u0438. - \u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 \u043F\u0435\u0434\u0430\u043B\u0438 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 1/3 \u043E\u0442 \u043E\u0431\u0449\u0435\u0433\u043E \u0445\u043E\u0434\u0430. - \u0412\u044B\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u043E\u0434\u043D\u043E\u043A\u0440\u0430\u0442...",
      "50 \u0431.: \u042F\u0432\u043D\u043E \u043E\u0449\u0443\u0449\u0430\u0435\u0442\u0441\u044F \u0430\u043D\u043E\u043C\u0430\u043B\u0438\u044F, \u043B\u0435\u0433\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430",
      "30 \u0431.: \u0412\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u043D\u0435\u0434\u043E\u0432\u043E\u043B\u044C\u0441\u0442\u0432\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u043F\u0440\u0438 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0438 \u0441 \u0434\u0440\u0443\u0433\u0438\u043C \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u043C.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430"
    ]
  },
  {
    code: "M2",
    zone: "M",
    category: "Brakes",
    categoryRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    title: "\u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u044D\u0444\u0444\u0435\u043A\u0442 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u044F",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u0442\u043E\u0440\u043C\u043E\u0437\u043E\u0432 \u0438\u043B\u0438 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u0430\u044F \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u044B.; \u0418\u043C\u0435\u044E\u0442\u0441\u044F \u0440\u0438\u0441\u043A\u0438 \u0434\u043B\u044F \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438.",
      "100 \u0431.: \u0422\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0439 \u043F\u0443\u0442\u044C \u0447\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u043E \u0434\u043B\u0438\u043D\u043D\u044B\u0439, \u043B\u0435\u0433\u043A\u043E \u0437\u0430\u043C\u0435\u0442\u0438\u0442\u044C.; \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0431\u0435\u0437 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438, \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u044F 50 \u043A\u043C/\u0447, \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0439 \u043F\u0443\u0442\u044C...",
      "50 \u0431.: - \u0422\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0439 \u043F\u0443\u0442\u044C \u044F\u0432\u043D\u043E \u0443\u0434\u043B\u0438\u043D\u0435\u043D, \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0439 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u0441\u043D\u0438\u0436\u0435\u043D\u0438\u0435 \u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438 (\u0443\u0441\u0442\u0430\u043B\u043E\u0441\u0442\u044C \u0442\u043E\u0440\u043C\u043E\u0437\u043E\u0432). - \u041F...",
      "30 \u0431.: - \u0422\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0439 \u043F\u0443\u0442\u044C \u0434\u043B\u0438\u043D\u043D\u044B\u0439, \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438 \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0439. - \u041F\u043E \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044E \u0441 \u0430\u0432\u0442\u043E\u043C\u043E\u0431..."
    ]
  },
  {
    code: "M3",
    zone: "M",
    category: "Brakes",
    categoryRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    title: "\u0412\u0438\u0431\u0440\u0430\u0446\u0438\u044F (\u0431\u0438\u0435\u043D\u0438\u0435, \u043F\u0443\u043B\u044C\u0441\u0430\u0446\u0438\u044F) \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u043F\u0435\u0434\u0430\u043B\u0438 \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438. \u041F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u044E\u0442\u0441\u044F \u044F\u0432\u043D\u044B\u0435 \u043A\u0440\u0430\u0442\u043A\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0441\u0438\u043B\u044C\u043D\u044B\u0435 \u0440\u044B\u0432\u043A\u0438 \u0438\u043B\u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043C\u0435\u043B\u043A...",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u043D\u0430 \u043F\u0435\u0434\u0430\u043B\u0438 \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438. \u041F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u044E\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u043A\u0440\u0430\u0442\u043A\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043C\u0435\u043B\u043A\u0438\u0435 \u0440\u044B\u0432\u043A\u0438 \u0438\u043B\u0438 \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435...",
      "30 \u0431.: \u0421\u043B\u0430\u0431\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u043D\u0430 \u043F\u0435\u0434\u0430\u043B\u0438 \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "M4",
    zone: "M",
    category: "Brakes",
    categoryRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    title: "\u0428\u0443\u043C / \u0441\u043A\u0440\u0438\u043F \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0428\u0443\u043C, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E. \u0428\u0443\u043C, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u0435\u0448\u0430\u0435\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u043D\u0435\u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0437\u0432\u0443\u043A\u0438/\u0448\u0443\u043C\u044B.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0421\u043B\u0430\u0431\u044B\u0435 \u043D\u0435\u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0437\u0432\u0443\u043A\u0438/\u0448\u0443\u043C\u044B.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "M5",
    zone: "M",
    category: "Brakes",
    categoryRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    title: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u043F\u044B\u043B\u044C / \u0441\u043B\u0435\u0434\u044B \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430 (\u043F\u0440\u0438\u0433\u043E\u0440\u0430\u043D\u0438\u044F)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u0441\u043B\u0435\u0434\u044B \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430 (\u043F\u0440\u0438\u0433\u043E\u0440\u0430\u043D\u0438\u044F) \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0441\u043B\u0435\u0434\u044B \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430 (\u043F\u0440\u0438\u0433\u043E\u0440\u0430\u043D\u0438\u044F) \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432. \u041E\u0431\u0448\u0438\u0440\u043D\u044B\u0435 \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0439 \u043F\u044B\u043B\u0438 \u043D\u0430 \u043E\u0431\u043E\u0434\u0435 \u043A\u043E\u043B\u0435...",
      "30 \u0431.: \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435, \u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0435, \u043D\u043E \u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0435 \u0432\u0440\u0443\u0447\u043D\u0443\u044E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0443\u0447\u0430\u0441\u0442\u043A\u0438 \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0439 \u043F\u044B\u043B\u0438 \u043D\u0430 \u043E\u0431\u043E\u0434\u0435 \u043A\u043E\u043B\u0435\u0441\u0430, \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u043E\u0442\u0434\u0435\u043B..."
    ]
  },
  {
    code: "M6",
    zone: "M",
    category: "Brakes",
    categoryRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    title: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438 / \u0437\u0430\u043D\u043E\u0441 \u0437\u0430\u0434\u043D\u0435\u0439 \u0447\u0430\u0441\u0442\u0438",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: \u0421\u0442\u0435\u043F\u0435\u043D\u044C \u0443\u0432\u043E\u0434\u0430 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0438\u043B\u0438 \u0437\u0430\u043D\u043E\u0441\u0430 \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F\u043C \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430 (\u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0438\u0441\u043F\u044B\u0442\u0430\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u043F\u043E\u043B\u043E\u0441\u0443...",
      "100 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0443\u0432\u043E\u0434 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0438\u043B\u0438 \u0437\u0430\u043D\u043E\u0441 \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041B\u0435\u0433\u043A\u0438\u0439 \u0443\u0432\u043E\u0434 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0438\u043B\u0438 \u0437\u0430\u043D\u043E\u0441 \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442"
    ]
  },
  {
    code: "M7",
    zone: "M",
    category: "Brakes",
    categoryRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    title: "\u0417\u0430\u043A\u043B\u0438\u043D\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u0440\u043C\u043E\u0437\u043E\u0432",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: \u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u043D\u0435 \u0441\u043F\u043E\u0441\u043E\u0431\u0435\u043D \u043A \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u043E\u0435 \u0437\u0430\u043A\u043B\u0438\u043D\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u0440\u043C\u043E\u0437\u043E\u0432, \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u043C\u0430\u043B\u043E\u0439 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0449\u0443\u0442\u0438\u043C\u043E\u0435 \u043F\u043E\u0434\u043A\u043B\u0438\u043D\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u0440\u043C\u043E\u0437\u043E\u0432.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "N1",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u0423\u0441\u0438\u043B\u0438\u0435 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0431\u043E\u043B\u044C\u0448\u043E\u0435/\u043C\u0430\u043B\u043E\u0435",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u0427\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F, \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u044E\u0449\u0435\u0435 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F.; \u041F\u0440\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u0441\u043E \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C\u044E 10 \u043A\u043C/\u0447 \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 5 \u0441...",
      "100 \u0431.: - \u0423\u0441\u0438\u043B\u0438\u0435 \u043D\u0430 \u0440\u0443\u043B\u0435 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0442\u044F\u0436\u0451\u043B\u043E\u0435 / \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043B\u0451\u0433\u043A\u043E\u0435, \u0440\u0435\u0437\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u044F \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F. - \u0417\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0443\u0441\u0438\u043B\u0438...",
      "50 \u0431.: - \u0423\u0441\u0438\u043B\u0438\u0435 \u043D\u0430 \u0440\u0443\u043B\u0435 \u0441\u043B\u0435\u0433\u043A\u0430 \u0442\u044F\u0436\u0435\u043B\u043E\u0435 / \u043B\u0435\u0433\u043A\u043E\u0435, \u0437\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u0440\u0435\u0437\u043A\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u044F \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F. - \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0443\u0441\u0438\u043B\u0438\u044F \u043D\u0430 \u0440\u0443\u043B\u0435 \u043F\u0440\u0438 \u043F\u043E\u0432...",
      "30 \u0431.: - \u0423\u0441\u0438\u043B\u0438\u0435 \u043D\u0430 \u0440\u0443\u043B\u0435 \u0441\u043B\u0435\u0433\u043A\u0430 \u0442\u044F\u0436\u0435\u043B\u043E\u0435 \u0438\u043B\u0438 \u043B\u0435\u0433\u043A\u043E\u0435, \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0440\u0435\u0437\u043A\u0438\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F \u0443\u0441\u0438\u043B\u0438\u044F \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F. - \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0443\u0441\u0438\u043B\u0438\u044F \u043D..."
    ]
  },
  {
    code: "N2",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C\u043E\u0441\u0442\u044C \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F (\u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043A\u043E\u043B\u0451\u0441 \u0438 \u0440\u0443\u043B\u044F \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0442\u044C\u0441\u044F \u0432 \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435)",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0441\u0430\u043C\u043E\u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430 \u0432 \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.; \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430: \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0443\u043F...",
      "100 \u0431.: - \u0417\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 (\u043F\u0435\u0440\u0435\u0445\u043B\u0451\u0441\u0442) / \u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u044B\u0439 \u0443\u0433\u043E\u043B \u043F\u0440\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0435 \u0440\u0443\u043B\u044F \u0432 \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435. - \u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430 \u0440...",
      "50 \u0431.: - \u0417\u0430\u043C\u0435\u0442\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 (\u043F\u0435\u0440\u0435\u0445\u043B\u0451\u0441\u0442) / \u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u044B\u0439 \u0443\u0433\u043E\u043B \u043F\u0440\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0435 \u0440\u0443\u043B\u044F \u0432 \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435. - \u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430 \u0440\u0443\u043B\u044F ...",
      "30 \u0431.: - \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 (\u043F\u0435\u0440\u0435\u0445\u043B\u0451\u0441\u0442) / \u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u044B\u0439 \u0443\u0433\u043E\u043B \u043F\u0440\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0435 \u0440\u0443\u043B\u044F \u0432 \u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435. - \u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430..."
    ]
  },
  {
    code: "N3",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u0420\u0435\u0430\u043A\u0446\u0438\u044F (\u043E\u0442\u043A\u043B\u0438\u043A) \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 (\u043B\u044E\u0444\u0442) \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0432\u0435\u043B\u0438\u043A \u0438 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0437\u0430\u043A\u043E\u043D\u043E\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F.; \u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434 (\u043B\u044E\u0444...",
      "50 \u0431.: - \u0417\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u043B\u044E\u0444\u0442\u0430 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430 (\u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u0445\u043E\u0434\u0430). - \u041A\u0440\u0430\u0439\u043D\u0435 \u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0440\u0435\u0430\u043A\u0446\u0438\u044F \u043D\u0430 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u0440\u0443\u043B\u044F, \u0441\u043A\u0430\u0447\u043A...",
      "30 \u0431.: \u041B\u044E\u0444\u0442 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430 (\u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0445\u043E\u0434) \u0443\u0432\u0435\u043B\u0438\u0447\u0435\u043D. \u041D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0440\u0435\u0430\u043A\u0446\u0438\u044F \u043D\u0430 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u0440\u0443\u043B\u044F, \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043B\u0438\u043D\u0435\u0439\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043E\u0442..."
    ]
  },
  {
    code: "N4",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u0421\u043C\u0435\u0449\u0435\u043D\u0438\u0435 (\u043D\u0435\u0441\u043E\u043E\u0441\u043D\u043E\u0441\u0442\u044C) \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0423\u0433\u043E\u043B \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F (\u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E / \u043D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C\u043E).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u0423\u0433\u043E\u043B \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440\u0441\u043A\u0438\u0439 / \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u0439 \u0434\u043E\u043F\u0443\u0441\u043A (\u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0443\u0436\u0435 \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0435\u0437\u0434\u043A\u0435).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F ...",
      "30 \u0431.: \u0421\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u043E\u043C\u0443 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 / \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u043E\u043C\u0443 \u0434\u043E\u043F\u0443\u0441\u043A\u0443 (\u043D\u043E \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0437\u0430\u043C\u0435\u0447\u0435\u043D\u043E \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C / \u043F\u0440\u0438\u0434\u0438\u0440\u0447\u0438\u0432\u044B\u043C \u043F\u043E\u043B\u044C\u0437\u043E\u0432..."
    ]
  },
  {
    code: "N5",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 / \u0430\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 (\u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430 \u0438\u043B\u0438 \u0442\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u0438)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0434\u043D\u0443 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u0440\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439, \u0447\u0442\u043E \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F (\u043D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C\u043E).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "50 \u0431.: \u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u0437\u0430\u043C\u0435\u0442\u043D\u043E \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0434\u043D\u0443 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u0440\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 (\u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0443\u0436\u0435 \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0435\u0437\u0434\u043A\u0435).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u043D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0434\u043D\u0443 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u0440\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 (\u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0437\u0430\u043C\u0435\u0447\u0435\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C / \u043F\u0440\u0438\u0434\u0438\u0440\u0447\u0438\u0432\u044B\u043C ..."
    ]
  },
  {
    code: "N6",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0432\u0443\u043A/\u0448\u0443\u043C \u043F\u0440\u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u0428\u0443\u043C, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E. \u0428\u0443\u043C, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u0435\u0448\u0430\u0435\u0442 (\u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u0435\u0442).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "30 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0435 \u043D\u0435\u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0437\u0432\u0443\u043A\u0438/\u0448\u0443\u043C\u044B.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "N7",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u0412\u0438\u0431\u0440\u0430\u0446\u0438\u044F \u0438 \u0443\u0434\u0430\u0440\u044B (\u0442\u043E\u043B\u0447\u043A\u0438) \u043F\u0440\u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435",
    scores: [
      50,
      30
    ],
    hints: [
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F / \u0434\u0440\u043E\u0436\u0430\u043D\u0438\u0435 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430 \u043F\u0440\u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435 (\u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0443\u0436\u0435 \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0435\u0437\u0434\u043A\u0435).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F / \u0434\u0440\u043E\u0436\u0430\u043D\u0438\u0435 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430 \u043F\u0440\u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435 (\u043E\u0449\u0443\u0442\u0438\u043C\u0430\u044F \u0440\u0443\u043A\u043E\u0439 \u0438 \u0442\u0435\u043B\u043E\u043C, \u043F\u0440\u0438\u0432\u043B\u0435\u043A\u0430\u044E\u0449\u0430\u044F \u0432\u043D\u0438\u043C\u0430\u043D\u0438\u0435).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C..."
    ]
  },
  {
    code: "N8",
    zone: "N",
    category: "Steering",
    categoryRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    title: "\u041D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u044C \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F / \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B",
    scores: [
      100,
      50
    ],
    hints: [
      "100 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0442\u043A\u0430\u0437 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044F \u0440\u0435\u0436\u0438\u043C\u043E\u0432 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F.\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0440\u0435\u0436\u0438\u043C\u0430 \u0440\u0443\u043B\u0435\u0432\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0432 \u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438 \u043E\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433..."
    ]
  },
  {
    code: "O1",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u041E\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435 / \u0432\u043E\u0437\u0433\u043E\u0440\u0430\u043D\u0438\u0435",
    scores: [
      300,
      100,
      50
    ],
    hints: [
      "300 \u0431.: \u041E\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435/\u0432\u043E\u0437\u0433\u043E\u0440\u0430\u043D\u0438\u0435, \u0432\u043B\u0438\u044F\u044E\u0449\u0435\u0435 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C. \u041E\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435/\u0432\u043E\u0437\u0433\u043E\u0440\u0430\u043D\u0438\u0435, \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0449\u0438\u0435 \u043A \u043E\u0442\u043A\u0430\u0437\u0443 \u0422\u0421.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "100 \u0431.: \u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043E\u0442\u043A\u0430\u0437, \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E \u0432\u043B\u0438\u044F\u044E\u0449\u0438\u0439 \u043D\u0430 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044E (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044F).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0431\u0449\u0438\u0439 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043E\u0442\u043A\u0430\u0437 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043E\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044F).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430."
    ]
  },
  {
    code: "O2",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0420\u0430\u0441\u0445\u043E\u0434 \u043C\u0430\u0441\u043B\u0430 / \u0441\u0438\u043D\u0438\u0439 \u0434\u044B\u043C (\u043C\u0430\u0441\u043B\u044F\u043D\u044B\u0439 \u0434\u044B\u043C \u0438\u0437 \u0432\u044B\u0445\u043B\u043E\u043F\u0430)",
    scores: [
      100,
      50
    ],
    hints: [
      "100 \u0431.: \u041F\u0440\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u044F\u0432\u043D\u044B\u0439 \u0441\u0438\u043D\u0438\u0439 \u0434\u044B\u043C \u0438\u0437 \u0432\u044B\u0445\u043B\u043E\u043F\u043D\u043E\u0439 \u0442\u0440\u0443\u0431\u044B.",
      "50 \u0431.: \u041F\u0440\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0441\u0438\u043D\u0438\u0439 \u0434\u044B\u043C \u0438\u0437 \u0432\u044B\u0445\u043B\u043E\u043F\u043D\u043E\u0439 \u0442\u0440\u0443\u0431\u044B."
    ]
  },
  {
    code: "O3",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u043E\u0445\u043B\u0430\u0436\u0434\u0430\u044E\u0449\u0435\u0439 \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0438",
    scores: [
      300,
      100
    ],
    hints: [
      "300 \u0431.: \u0421\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u044B \u043E\u0445\u043B\u0430\u0436\u0434\u0430\u044E\u0449\u0435\u0439 \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0438, \u043F\u0440\u0438\u0432\u0435\u0434\u0448\u0435\u0435 \u043A \u043E\u0442\u043A\u0430\u0437\u0443 \u0422\u0421.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "100 \u0431.: \u0421\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u044B \u043E\u0445\u043B\u0430\u0436\u0434\u0430\u044E\u0449\u0435\u0439 \u0436\u0438\u0434\u043A\u043E\u0441\u0442\u0438 (\u0441 \u0440\u0438\u0441\u043A\u043E\u043C \u043E\u0442\u043A\u0430\u0437\u0430 \u0422\u0421.).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430."
    ]
  },
  {
    code: "O4",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0412\u0438\u0431\u0440\u0430\u0446\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E \u0438\u043B\u0438 \u043A\u0440\u0430\u0439\u043D\u0435\u0435 \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0435\u043D\u0438\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0449\u0443\u0442\u0438\u043C\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "O5",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0431\u043E\u0440\u043E\u0442\u044B \u0445\u043E\u043B\u043E\u0441\u0442\u043E\u0433\u043E \u0445\u043E\u0434\u0430 /\u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041A\u0440\u0430\u0439\u043D\u0435 \u043D\u0435\u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0442\u0447\u0451\u0442\u043B\u0438\u0432\u043E \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u043C\u0430\u044F \u043D\u0435\u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0445\u043E\u043B\u043E\u0441\u0442\u043E\u0433\u043E \u0445\u043E\u0434\u0430.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: - \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043D\u0435\u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0445\u043E\u043B\u043E\u0441\u0442\u043E\u0433\u043E \u0445\u043E\u0434\u0430 / \u043F\u043E \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044E \u0441 \xAB\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u043E\u0431\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0445\u043E\u043B\u043E\u0441\u0442\u043E\u0433\u043E \u0445\u043E\u0434\u0430\xBB: \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0432\u044B\u0441\u043E\u043A\u0438\u0435 / \u0441\u043B\u0438\u0448\u043A..."
    ]
  },
  {
    code: "O6",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0410\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F / \u0421\u043A\u043B\u043E\u043D\u043D\u043E\u0441\u0442\u044C \u043A \u0441\u0430\u043C\u043E\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u043E\u0439 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F",
    scores: [
      300
    ],
    hints: [
      "300 \u0431.: \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F (\u043D\u0430 \u0445\u043E\u043B\u043E\u0441\u0442\u043E\u043C \u0445\u043E\u0434\u0443, \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F, \u043F\u0440\u0438 \u0442\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0438); \u041F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0443\u0433\u0440\u043E\u0437\u0443 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438"
    ]
  },
  {
    code: "O7",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u041F\u043B\u043E\u0445\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u0438\u0441\u0442\u043E\u0441\u0442\u044C / \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0435 \u0440\u044B\u0432\u043A\u0438 / \u0442\u043E\u043B\u0447\u043A\u0438 \u0438 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u0445\u043E\u0434\u0430 (\u043D\u0435\u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C) \u043F\u0440\u0438 \u0440\u0430\u0437\u0433\u043E\u043D\u0435 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0438 (\u043D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C\u043E).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0449\u0443\u0442\u0438\u043C\u044B\u0435 \u0440\u044B\u0432\u043A\u0438 / \u0442\u043E\u043B\u0447\u043A\u0438 \u0438 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u0445\u043E\u0434\u0430 (\u043D\u0435\u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C) \u043F\u0440\u0438 \u0440\u0430\u0437\u0433\u043E\u043D\u0435 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0438, \u043B\u0438\u0431\u043E \u043E\u0449\u0443\u0442\u0438\u043C\u0430\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u0430\u044F \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0440\u0430\u0437...",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0440\u044B\u0432\u043A\u0438 / \u0442\u043E\u043B\u0447\u043A\u0438 \u0438 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u0445\u043E\u0434\u0430 (\u043D\u0435\u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C) \u043F\u0440\u0438 \u0440\u0430\u0437\u0433\u043E\u043D\u0435 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0438, \u043B\u0438\u0431\u043E \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u0440\u0435\u0430\u043A\u0446\u0438\u0438 (\u043E\u0449\u0443\u0442\u0438\u043C\u043E \u0434\u043B\u044F \u043F\u043E\u043B\u044C..."
    ]
  },
  {
    code: "O8",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0413\u0443\u043B (\u0440\u0451\u0432, \u043D\u0438\u0437\u043A\u043E\u0447\u0430\u0441\u0442\u043E\u0442\u043D\u044B\u0439 \u0448\u0443\u043C) (\u0412 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435 \u0440\u0430\u0431\u043E\u0442\u044B \u0441\u0438\u043B\u043E\u0432\u043E\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0433\u0443\u043B; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0433\u0443\u043B; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0433\u0443\u043B; \u0422\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C."
    ]
  },
  {
    code: "O9",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0413\u0440\u043E\u043C\u043A\u0438\u0439 \u0448\u0443\u043C / \u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F (\u043E\u0442 \u0441\u0438\u043B\u043E\u0432\u043E\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0441\u0438\u043B\u044C\u043D\u043E \u043C\u0435\u0448\u0430\u044E\u0442 \u0438\u043B\u0438 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "O10",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0423\u0434\u0430\u0440 (\u0440\u0435\u0437\u043A\u043E\u0435 \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435, \u0441\u0442\u0443\u043A \u043E\u0442 \u0441\u0438\u043B\u043E\u0432\u043E\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440, \u0441\u0438\u043B\u044C\u043D\u043E \u043C\u0435\u0448\u0430\u044E\u0449\u0438\u0439 \u0438\u043B\u0438 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0449\u0438\u0439 (\u043D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C\u043E).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0449\u0443\u0442\u0438\u043C\u044B\u0439 \u0443\u0434\u0430\u0440, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442 (\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C \u044D\u0442\u043E \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440, \u0432\u043E\u0437\u043D\u0438\u043A\u0430\u044E\u0449\u0438\u0439 \u0438\u0437\u0440\u0435\u0434\u043A\u0430 (\u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0447\u0443\u0432\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C).; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "O11",
    zone: "O",
    category: "Powertrain",
    categoryRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    title: "\u0414\u0435\u0442\u043E\u043D\u0430\u0446\u0438\u044F \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F (\u041D\u0435\u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0442\u0443\u043A/\u0437\u0432\u043E\u043D \u0432 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0435 \u0438\u0437-\u0437\u0430 \u043F\u0440\u0435\u0436\u0434\u0435\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0433\u043E \u0432\u043E\u0441\u043F\u043B\u0430\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0442\u043E\u043F\u043B\u0438\u0432\u0430)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041D\u0435\u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u043D\u044B\u0439 \u0437\u0432\u0443\u043A \u0434\u0435\u0442\u043E\u043D\u0430\u0446\u0438\u0438 \u043F\u0440\u0438 \u0440\u0430\u0431\u043E\u0442\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u0417\u0432\u0443\u043A \u0434\u0435\u0442\u043E\u043D\u0430\u0446\u0438\u0438 \u0432\u043E\u0441\u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u043A \u043F\u0440\u0438\u0437\u043D\u0430\u043A \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438 \u0438 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u043E\u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0435...",
      "50 \u0431.: - \u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0441\u0438\u043B\u0435\u043D\u043D\u044B\u0439 \u0437\u0432\u0443\u043A \u0434\u0435\u0442\u043E\u043D\u0430\u0446\u0438\u0438 (\u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439, \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u043D\u044B\u0445 \u043D\u0430 \u0432\u044B\u0441\u043E\u043A\u043E\u043E\u043A\u0442\u0430\u043D\u043E\u0432\u043E\u0435 \u0442\u043E\u043F\u043B\u0438\u0432\u043E, \u043F\u0440\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438 \u043E\u0431\u044B\u0447\u043D\u043E\u0433\u043E \u0442\u043E\u043F\u043B...",
      "30 \u0431.: - \u041E\u0442\u0447\u0451\u0442\u043B\u0438\u0432\u043E \u0441\u043B\u044B\u0448\u0438\u043C\u044B\u0439 \u0437\u0432\u0443\u043A \u0434\u0435\u0442\u043E\u043D\u0430\u0446\u0438\u0438 (\u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439, \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u043D\u044B\u0445 \u043D\u0430 \u0432\u044B\u0441\u043E\u043A\u043E\u043E\u043A\u0442\u0430\u043D\u043E\u0432\u043E\u0435 \u0442\u043E\u043F\u043B\u0438\u0432\u043E, \u043F\u0440\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438 \u043E\u0431\u044B\u0447\u043D\u043E\u0433\u043E \u0442\u043E\u043F\u043B\u0438..."
    ]
  },
  {
    code: "P1",
    zone: "P",
    category: "Transmission",
    categoryRu: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F",
    title: "\u0412\u0438\u0431\u0440\u0430\u0446\u0438\u044F (\u0434\u0440\u043E\u0436\u044C, \u0442\u0440\u044F\u0441\u043A\u0430) \u0432 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u0438",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0439\u0441\u0442\u0432\u043E \u0438\u043B\u0438 \u043A\u0440\u0430\u0439\u043D\u0435\u0435 \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0435\u043D\u0438\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041E\u0449\u0443\u0442\u0438\u043C\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u043E\u043F\u0430\u0441\u0435\u043D\u0438\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "P2",
    zone: "P",
    category: "Transmission",
    categoryRu: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F",
    title: "\u041F\u043B\u043E\u0445\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u0438\u0441\u0442\u043E\u0441\u0442\u044C / \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 (\u0438\u0437-\u0437\u0430 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u0438)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u041F\u0440\u0438 \u0440\u0430\u0437\u0433\u043E\u043D\u0435 \u0438\u043B\u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u0441\u0438\u043B\u044C\u043D\u0430\u044F \u0440\u044B\u0432\u043A\u043E\u0432\u043E\u0441\u0442\u044C \u0438 \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u044B (\u043D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C\u043E).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041F\u0440\u0438 \u0440\u0430\u0437\u0433\u043E\u043D\u0435 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u0442\u043D\u0430\u044F \u0440\u044B\u0432\u043A\u043E\u0432\u043E\u0441\u0442\u044C, \u043D\u0435\u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u0438\u043B\u0438 \u0441\u043B\u0430\u0431\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 (\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C \u044D...",
      "30 \u0431.: \u041F\u0440\u0438 \u0440\u0430\u0437\u0433\u043E\u043D\u0435 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0435\u0442\u0441\u044F \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0440\u044B\u0432\u043A\u043E\u0432\u043E\u0441\u0442\u044C, \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C (\u043D\u0435\u0440\u043E\u0432\u043D\u043E\u0441\u0442\u044C) \u0438\u043B\u0438 \u0437\u0430\u043F\u0430\u0437\u0434\u044B\u0432\u0430\u043D\u0438\u0435 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438, \u0430 \u0442\u0430\u043A\u0436\u0435 \u043F\u043B\u043E\u0445\u0430\u044F \u0440\u0435\u0430..."
    ]
  },
  {
    code: "P3",
    zone: "P",
    category: "Transmission",
    categoryRu: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F",
    title: "\u041D\u0430\u043B\u0438\u0447\u0438\u0435 \u0448\u0443\u043C\u0430 / \u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F (\u043E\u0442 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u0438)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0441\u0438\u043B\u044C\u043D\u043E \u043C\u0435\u0448\u0430\u044E\u0442 \u0438\u043B\u0438 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u044E\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041D\u0435\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0448\u0443\u043C/\u043F\u043B\u043E\u0445\u0430\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438.; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  },
  {
    code: "P4",
    zone: "P",
    category: "Transmission",
    categoryRu: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F",
    title: "\u0423\u0434\u0430\u0440 (\u0440\u0435\u0437\u043A\u043E\u0435 \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435, \u0441\u0442\u0443\u043A \u043E\u0442 \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u0438)",
    scores: [
      100,
      50,
      30
    ],
    hints: [
      "100 \u0431.: \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 (\u0441\u0442\u0443\u043A), \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0441\u0438\u043B\u044C\u043D\u043E \u043C\u0435\u0448\u0430\u0435\u0442 \u0438\u043B\u0438 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u043E \u0440\u0430\u0437\u0434\u0440\u0430\u0436\u0430\u0435\u0442 (\u043D\u0435\u043F\u0440\u0438\u0435\u043C\u043B\u0435\u043C\u043E).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u0417\u0430\u043C\u0435\u0442\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 (\u0441\u0442\u0443\u043A), \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0434\u0438\u0441\u043A\u043E\u043C\u0444\u043E\u0440\u0442 (\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0438\u0442\u044C \u044D\u0442\u043E \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u041D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 (\u0441\u0442\u0443\u043A), \u0432\u043E\u0437\u043D\u0438\u043A\u0430\u044E\u0449\u0438\u0439 \u0438\u0437\u0440\u0435\u0434\u043A\u0430 (\u0437\u0430\u043C\u0435\u0442\u043D\u043E).; \u041C\u043E\u0436\u0435\u0442 \u043F\u043E\u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442."
    ]
  },
  {
    code: "P5",
    zone: "P",
    category: "Transmission",
    categoryRu: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F",
    title: "\u0412\u044B\u0445\u043E\u0434 \u0438\u0437 \u0437\u0430\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u044F / \u0441\u0430\u043C\u043E\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 (Out of gear/out of gear). (\u0414\u0435\u0444\u0435\u043A\u0442, \u043F\u0440\u0438 \u043A\u043E\u0442\u043E\u0440\u043E\u043C \u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F \u0441\u0430\u043C\u043E\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u043E \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0438\u043B\u0438 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0435\u0451 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0442\u044C.)",
    scores: [
      300,
      100
    ],
    hints: [
      "300 \u0431.: \u0427\u0430\u0441\u0442\u043E\u0435 \u0441\u0430\u043C\u043E\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435/\u0441\u0445\u043E\u0434 \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u043F\u043E\u0442\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u0443\u044E \u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0434\u043B\u044F \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438.; \u0412\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C ...",
      "100 \u0431.: \u041F\u0440\u0435\u0434\u0441\u043A\u0430\u0437\u0443\u0435\u043C\u043E\u0435 \u0441\u0430\u043C\u043E\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435/\u0441\u0445\u043E\u0434 \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438, \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C \u0432\u0441\u0451 \u0435\u0449\u0451 \u0441\u043F\u043E\u0441\u043E\u0431\u0435\u043D \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435.; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430..."
    ]
  },
  {
    code: "P6",
    zone: "P",
    category: "Transmission",
    categoryRu: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F",
    title: "\u0417\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447 / \u0437\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u043E\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 / \u0437\u0430\u0442\u0440\u0443\u0434\u043D\u0451\u043D\u043D\u043E\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438",
    scores: [
      300,
      100,
      50,
      30
    ],
    hints: [
      "300 \u0431.: \u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435 \u0440\u0435\u0436\u0438\u043C\u0430 D \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u0440\u0435\u0436\u0438\u043C R).; \u0412\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F.",
      "100 \u0431.: \u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 (\u043D\u0435 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u0438\u043B\u0438 \u043D\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u043D\u0430.",
      "50 \u0431.: \u041F\u0440\u043E\u043F\u0443\u0441\u043A \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 (\u0437\u0430\u043F\u0443\u0441\u043A \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 B), \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u0434\u0430\u0447> 2 \u0441\u0435\u043A\u0443\u043D\u0434 (ND \u0438 NR).; \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u043C\u043E\u043D\u0442.",
      "30 \u0431.: \u0417\u0430\u0435\u0434\u0430\u043D\u0438\u0435, \u043D\u0435\u043D\u0430\u0434\u0451\u0436\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 (\u043D\u0430\u0447\u0438\u043D\u0430\u044F \u0441 \u0443\u0440\u043E\u0432\u043D\u044F C).; \u041E\u0431\u044B\u0447\u043D\u043E \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0440\u0435\u043C\u043E\u043D\u0442\u0430."
    ]
  }
];

// src/data/defectCategories.ts
var ZONE_CATEGORY = {
  A: { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041B\u041A\u041F" },
  B: { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041A\u0443\u0437\u043E\u0432" },
  C: { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C" },
  D: { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0421\u0430\u043B\u043E\u043D" },
  E: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435" },
  F: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u041C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430" },
  G: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "ADAS" },
  H: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u0440\u0433\u043E\u043D\u043E\u043C\u0438\u043A\u0430" },
  I: { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438" },
  J: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0413\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C" },
  K: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "NVH" },
  L: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430" },
  M: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430" },
  N: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435" },
  O: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430" },
  P: { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F" }
};
var DEFECT_CATEGORY_GROUPS = [
  "\u0414\u0435\u0442\u0430\u043B\u044C",
  "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B"
];
var DEFECT_CATEGORY_PRESETS = {
  \u0414\u0435\u0442\u0430\u043B\u044C: [
    "\u0417\u0430\u0437\u043E\u0440\u044B \u0438 \u0433\u043B\u0430\u0434\u043A\u043E\u0441\u0442\u044C",
    "\u0413\u0440\u044F\u0437\u044C \u0432 \u043A\u0440\u0430\u0441\u043A\u0435",
    "\u041B\u041A\u041F",
    "\u041A\u0443\u0437\u043E\u0432",
    "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C",
    "\u0421\u0430\u043B\u043E\u043D",
    "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438",
    "\u041A\u0440\u0435\u043F\u0451\u0436 \u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u043D\u043E\u0441\u0442\u044C",
    "\u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",
    "\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
    "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B",
    "\u041F\u0440\u043E\u0447\u0435\u0435"
  ],
  \u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B: [
    "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
    "\u041C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430",
    "ADAS",
    "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u044D\u0440\u0433\u043E\u043D\u043E\u043C\u0438\u043A\u0430",
    "NVH",
    "\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430",
    "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
    "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430",
    "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F",
    "\u0413\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C",
    "\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0440\u0443\u043B\u044F",
    "\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430",
    "\u0418\u043D\u0434\u0438\u043A\u0430\u0446\u0438\u044F",
    "\u041F\u0440\u043E\u0447\u0435\u0435"
  ]
};
function clean(value) {
  return value.toLowerCase().replace(/ё/g, "\u0435").replace(/\s+/g, " ").trim();
}
function hasAny(text, words) {
  return words.some((word) => text.includes(word));
}
function categoryByZone(zone, text) {
  const normalizedZone = zone.trim().toUpperCase().slice(0, 1);
  if (!ZONE_CATEGORY[normalizedZone]) return null;
  if (normalizedZone === "A") {
    if (hasAny(text, ["\u0433\u0440\u044F\u0437\u044C \u0432 \u043A\u0440\u0430\u0441\u043A\u0435", "\u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u0435 \u043A\u0440\u0430\u0441\u043A\u0438"])) {
      return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0413\u0440\u044F\u0437\u044C \u0432 \u043A\u0440\u0430\u0441\u043A\u0435" };
    }
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041B\u041A\u041F" };
  }
  if (normalizedZone === "B") {
    if (hasAny(text, ["\u0437\u0430\u0437\u043E\u0440", "\u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442", "\u0433\u043B\u0430\u0434\u043A", "\u043F\u0435\u0440\u0435\u043F\u0430\u0434", "\u043D\u0435\u0441\u043E\u043E\u0441\u043D", "flush"])) {
      return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0417\u0430\u0437\u043E\u0440\u044B \u0438 \u0433\u043B\u0430\u0434\u043A\u043E\u0441\u0442\u044C" };
    }
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041A\u0443\u0437\u043E\u0432" };
  }
  if (normalizedZone === "C") {
    if (hasAny(text, ["\u0437\u0430\u0437\u043E\u0440", "\u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442", "\u0433\u043B\u0430\u0434\u043A", "\u043F\u0435\u0440\u0435\u043F\u0430\u0434", "\u043D\u0435\u0441\u043E\u043E\u0441\u043D", "flush"])) {
      return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0417\u0430\u0437\u043E\u0440\u044B \u0438 \u0433\u043B\u0430\u0434\u043A\u043E\u0441\u0442\u044C" };
    }
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C" };
  }
  if (normalizedZone === "D") {
    if (hasAny(text, ["\u0437\u0430\u0437\u043E\u0440", "\u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442", "\u0433\u043B\u0430\u0434\u043A", "\u043F\u0435\u0440\u0435\u043F\u0430\u0434", "\u043D\u0435\u0441\u043E\u043E\u0441\u043D", "flush"])) {
      return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0417\u0430\u0437\u043E\u0440\u044B \u0438 \u0433\u043B\u0430\u0434\u043A\u043E\u0441\u0442\u044C" };
    }
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0421\u0430\u043B\u043E\u043D" };
  }
  if (normalizedZone === "H" && hasAny(text, ["\u043F\u043E\u0434\u0441\u0432\u0435\u0442"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0440\u0443\u043B\u044F" };
  }
  return { ...ZONE_CATEGORY[normalizedZone] };
}
function classifyDefect(description, zone) {
  const text = clean(description || "");
  if (zone) {
    const byZone = categoryByZone(zone, text);
    if (byZone) return byZone;
  }
  if (hasAny(text, ["\u043F\u043E\u0434\u0441\u0432\u0435\u0442"]) && hasAny(text, ["\u0440\u0443\u043B", "\u0440\u0443\u043B\u0435\u0432"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0440\u0443\u043B\u044F" };
  }
  if (hasAny(text, ["\u043F\u043E\u0434\u0441\u0432\u0435\u0442"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430" };
  }
  if (hasAny(text, ["\u0438\u043D\u0434\u0438\u043A\u0430\u0446"]) && hasAny(text, ["\u043A\u0430\u043F\u043E\u0442"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0418\u043D\u0434\u0438\u043A\u0430\u0446\u0438\u044F" };
  }
  if (hasAny(text, ["\u0438\u043D\u0434\u0438\u043A\u0430\u0446", "\u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434", "\u0441\u0438\u0433\u043D\u0430\u043B\u0438\u0437"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0418\u043D\u0434\u0438\u043A\u0430\u0446\u0438\u044F" };
  }
  if (hasAny(text, ["\u0433\u0440\u044F\u0437\u044C \u0432 \u043A\u0440\u0430\u0441\u043A\u0435", "\u0437\u0430\u0433\u0440\u044F\u0437\u043D\u0435\u043D\u0438\u0435 \u043A\u0440\u0430\u0441\u043A\u0438", "\u0433\u0440\u044F\u0437\u044C \u043D\u0430 \u043A\u0440\u0430\u0441\u043A\u0435"])) {
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0413\u0440\u044F\u0437\u044C \u0432 \u043A\u0440\u0430\u0441\u043A\u0435" };
  }
  if (hasAny(text, ["\u0437\u0430\u0437\u043E\u0440", "\u043F\u0435\u0440\u0435\u043F\u0430\u0434", "\u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442", "\u0433\u043B\u0430\u0434\u043A", "flush", "\u043D\u0435\u0441\u043E\u043E\u0441\u043D"])) {
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0417\u0430\u0437\u043E\u0440\u044B \u0438 \u0433\u043B\u0430\u0434\u043A\u043E\u0441\u0442\u044C" };
  }
  if (hasAny(text, ["\u0443\u0442\u0435\u0447\u043A", "\u043F\u0440\u043E\u0442\u0435\u0447\u043A", "\u0442\u0435\u0447\u044C", "\u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0447"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0413\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C" };
  }
  if (hasAny(text, ["\u043F\u043E\u0434\u0432\u0435\u0441\u043A", "\u0430\u043C\u043E\u0440\u0442\u0438\u0437\u0430\u0442\u043E\u0440", "\u0441\u0442\u043E\u0439\u043A"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430" };
  }
  if (hasAny(text, ["\u0442\u043E\u0440\u043C\u043E\u0437", "\u0441\u0443\u043F\u043F\u043E\u0440\u0442", "\u043A\u043E\u043B\u043E\u0434\u043A"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430" };
  }
  if (hasAny(text, ["\u0440\u0443\u043B\u0435\u0432", "\u0440\u0443\u043B\u044C"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435" };
  }
  if (hasAny(text, ["\u043A\u043E\u0440\u043E\u0431\u043A", "\u0442\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441", "\u043F\u0435\u0440\u0435\u0434\u0430\u0447", "\u0430\u043A\u043F\u043F", "\u043A\u043F\u043F"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F" };
  }
  if (hasAny(text, ["\u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B", "\u0441\u0438\u043B\u043E\u0432", "\u0432\u044B\u0445\u043B\u043E\u043F", "\u043E\u0445\u043B\u0430\u0436\u0434", "\u0442\u0443\u0440\u0431\u0438\u043D", "\u0434\u0432\u0441"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430" };
  }
  if (hasAny(text, ["\u0448\u0443\u043C", "\u0441\u043A\u0440\u0438\u043F", "\u0432\u0438\u0431\u0440\u0430\u0446", "\u0441\u0442\u0443\u043A", "\u0433\u0443\u043B", "\u0434\u0440\u0435\u0431\u0435\u0437\u0436"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "NVH" };
  }
  if (hasAny(text, ["\u043C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434", "\u0434\u0438\u0441\u043F\u043B\u0435\u0439", "\u0430\u0443\u0434\u0438\u043E", "\u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B", "\u044D\u043A\u0440\u0430\u043D"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u041C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430" };
  }
  if (hasAny(text, ["adas", "\u0430\u0441\u0441\u0438\u0441\u0442\u0435\u043D\u0442", "\u043A\u0440\u0443\u0438\u0437", "\u043A\u0430\u043C\u0435\u0440", "\u0440\u0430\u0434\u0430\u0440", "\u043F\u0430\u0440\u043A\u0442\u0440\u043E\u043D\u0438\u043A"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "ADAS" };
  }
  if (hasAny(text, ["\u043A\u0440\u0430\u0441\u043A", "\u043B\u043A\u043F", "\u0446\u0430\u0440\u0430\u043F\u0438\u043D", "\u0441\u043A\u043E\u043B", "\u043F\u043E\u043A\u0440\u0430\u0441", "\u0432\u043E\u0440\u0441\u0438\u0441\u0442", "\u043A\u043E\u0440\u0440\u043E\u0437", "\u0440\u0436\u0430\u0432", "\u043F\u043E\u0434\u0442\u0435\u043A", "\u0437\u0430\u0442\u0435\u0447", "\u043C\u0430\u0442\u043E\u0432", "\u0448\u0430\u0433\u0440\u0435\u043D", "\u0430\u043F\u0435\u043B\u044C\u0441\u0438\u043D\u043E\u0432"])) {
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041B\u041A\u041F" };
  }
  if (hasAny(text, ["\u043D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442", "\u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432", "\u043E\u0442\u043A\u0430\u0437", "\u043D\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440", "inop", "\u044D\u043B\u0435\u043A\u0442\u0440", "\u043F\u0440\u043E\u0432\u043E\u0434", "\u0440\u0430\u0437\u044A\u0435\u043C", "\u0440\u0430\u0437\u044A\u0451\u043C", "\u043F\u043E\u0434\u0441\u0432\u0435\u0442", "\u043A\u043B\u0438\u043C\u0430\u0442", "\u0441\u0442\u0435\u043A\u043B\u043E\u043F\u043E\u0434\u044A\u0435\u043C", "\u0441\u0442\u0435\u043A\u043B\u043E\u043F\u043E\u0434\u044A\u0451\u043C"])) {
    return { categoryGroup: "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B", categoryName: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435" };
  }
  if (hasAny(text, ["\u043D\u0435\u0437\u0430\u043A\u0440\u0435\u043F", "\u043D\u0435 \u0437\u0430\u043A\u0440\u0435\u043F", "\u043D\u0435\u0437\u0430\u0444\u0438\u043A\u0441", "\u043D\u0435 \u0437\u0430\u0444\u0438\u043A\u0441", "\u043A\u0440\u0435\u043F\u043B\u0435\u043D", "\u043A\u0440\u0435\u043F\u043B\u0451\u043D", "\u043A\u043B\u0438\u043F\u0441", "\u0431\u043E\u043B\u0442", "\u0433\u0430\u0439\u043A", "\u0437\u0430\u0442\u044F\u043D", "\u0443\u0441\u0442\u0430\u043D\u043E\u0432", "\u0437\u0430\u0449\u0435\u043B", "\u0437\u0430\u0449\u0451\u043B"])) {
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041A\u0440\u0435\u043F\u0451\u0436 \u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430" };
  }
  if (hasAny(text, ["\u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432", "\u043F\u0440\u043E\u043F\u0443\u0449", "\u043D\u0435\u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442"])) {
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u043D\u043E\u0441\u0442\u044C" };
  }
  if (hasAny(text, ["\u0434\u0435\u0444\u043E\u0440\u043C", "\u043F\u043E\u0433\u043D\u0443\u0442", "\u0438\u0437\u0433\u0438\u0431", "\u0432\u043E\u043B\u043D\u0430"])) {
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u0414\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F" };
  }
  if (hasAny(text, ["\u043F\u043E\u0432\u0440\u0435\u0436\u0434", "\u0446\u0430\u0440\u0430\u043F\u0438\u043D", "\u0441\u043A\u043E\u043B", "\u0432\u043C\u044F\u0442\u0438\u043D", "\u0442\u0440\u0435\u0449\u0438\u043D", "\u0438\u0437\u043B\u043E\u043C"])) {
    return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435" };
  }
  return { categoryGroup: "\u0414\u0435\u0442\u0430\u043B\u044C", categoryName: "\u041F\u0440\u043E\u0447\u0435\u0435" };
}
function resolveCatalogDefectCategory(code, title) {
  const zone = code.trim().toUpperCase().slice(0, 1);
  return classifyDefect(title, zone);
}
function classifyRegistryDescription(description) {
  return classifyDefect(description);
}

// src/data/auditCatalog.ts
var AUDIT_CATALOG = auditCatalogData_default.map((item) => {
  const category = resolveCatalogDefectCategory(item.code, item.title);
  return {
    ...item,
    categoryGroup: category.categoryGroup,
    categoryName: category.categoryName
  };
});
var AUDIT_ZONES = [
  { code: "A", nameRu: "\u041B\u041A\u041F", categoryEn: "Paint", defaultWorkshop: "\u041E\u043A\u0440\u0430\u0441\u043A\u0430" },
  { code: "B", nameRu: "\u041A\u0443\u0437\u043E\u0432", categoryEn: "Body", defaultWorkshop: "\u0421\u0432\u0430\u0440\u043A\u0430" },
  { code: "C", nameRu: "\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C", categoryEn: "Exterior", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "D", nameRu: "\u0421\u0430\u043B\u043E\u043D", categoryEn: "Interior", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "E", nameRu: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435", categoryEn: "Electrical", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "F", nameRu: "\u041C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0434\u0438\u0430", categoryEn: "Multimedia", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "G", nameRu: "\u0421\u0438\u0441\u0442\u0435\u043C\u044B \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F", categoryEn: "ADAS", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "H", nameRu: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", categoryEn: "Controls", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "I", nameRu: "\u041C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043E\u0442\u0441\u0435\u043A \u0438 \u0448\u0430\u0441\u0441\u0438", categoryEn: "Chassis", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "J", nameRu: "\u0413\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C", categoryEn: "Water", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "K", nameRu: "NVH (\u0428\u0443\u043C/\u0432\u0438\u0431\u0440\u0430\u0446\u0438\u044F)", categoryEn: "NVH", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "L", nameRu: "\u041F\u043E\u0434\u0432\u0435\u0441\u043A\u0430", categoryEn: "Suspension", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "M", nameRu: "\u0422\u043E\u0440\u043C\u043E\u0437\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430", categoryEn: "Brakes", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "N", nameRu: "\u0420\u0443\u043B\u0435\u0432\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", categoryEn: "Steering", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "O", nameRu: "\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430", categoryEn: "Powertrain", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" },
  { code: "P", nameRu: "\u0422\u0440\u0430\u043D\u0441\u043C\u0438\u0441\u0441\u0438\u044F", categoryEn: "Transmission", defaultWorkshop: "\u0421\u0431\u043E\u0440\u043A\u0430" }
];

// src/utils/auditLogic.ts
function getTodayIsoDate() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function formatDateRu(isoDate) {
  const trimmed = isoDate.trim();
  if (!trimmed) {
    return "";
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return trimmed;
  }
  return `${match[3]}.${match[2]}.${match[1]}`;
}
function scoreToLevel(score) {
  switch (score) {
    case 300:
      return "S";
    case 100:
      return "A";
    case 50:
      return "B50";
    case 30:
      return "B30";
    case 10:
    default:
      return "C";
  }
}
function levelToScore(level) {
  switch (level) {
    case "S":
      return 300;
    case "A":
      return 100;
    case "B50":
      return 50;
    case "B30":
      return 30;
    case "C":
    default:
      return 10;
  }
}
function getDefaultWorkshopForZone(zone) {
  const found = AUDIT_ZONES.find((z) => z.code === zone.toUpperCase());
  return found ? found.defaultWorkshop : "";
}
function createEmptyReactionSheet(todayIso2 = getTodayIsoDate()) {
  return {
    auditType: "Static CPA",
    model: "",
    vin: "",
    date: todayIso2,
    auditorComment: "",
    defectCode: "",
    defectLevel: "",
    category: "",
    categoryGroup: "",
    workshop: "",
    responsibleName: "",
    responsibleArea: "",
    responsibleRole: "",
    checkedShift1: "",
    checkedShift2: "",
    checkedShift3: "",
    defectShift1: "",
    defectShift2: "",
    defectShift3: "",
    notesChecked: "",
    notesDefects: "",
    rootCause: "",
    immediateActions: "",
    immediateDate: "",
    correctiveActions: "",
    correctiveDate: "",
    qcActions: "",
    qcDate: "",
    photo: null
  };
}
function buildReactionSheetFromDefect(report, defect) {
  const base = createEmptyReactionSheet(report.reviewDate || getTodayIsoDate());
  const zoneLetter = defect.standardCode.slice(0, 1).toUpperCase();
  const commentParts = [defect.defectArea.trim(), defect.defectDescription.trim()].filter(Boolean);
  const combinedComment = commentParts.length === 2 && !defect.defectArea.toLowerCase().includes(defect.defectDescription.toLowerCase()) ? `${commentParts[0]} \u2014 ${commentParts[1]}` : commentParts[0] || "";
  return {
    ...base,
    auditType: report.auditType || "Static CPA",
    model: report.model,
    vin: report.vin,
    date: report.reviewDate || base.date,
    auditorComment: combinedComment,
    defectCode: defect.standardCode,
    defectLevel: scoreToLevel(defect.evaluation),
    category: defect.category,
    categoryGroup: defect.categoryGroup,
    workshop: getDefaultWorkshopForZone(zoneLetter),
    photo: defect.photo ? { ...defect.photo, markers: [...defect.photo.markers] } : null
  };
}

// src/utils/shiftPlanLogic.ts
function todayIso() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function createEmptyShiftPlan(date = todayIso(), shift = "\u0410") {
  return {
    date,
    shift,
    auditors: [
      {
        id: "auditor-1",
        defaultLabel: "\u0410\u0443\u0434\u0438\u0442\u043E\u0440 1",
        auditorName: "",
        activities: [
          { id: "a1-static", name: "Static CPA (+\u0434\u0443\u0448)", planText: "1", models: {}, comment: "" },
          { id: "a1-dynamic", name: "Dynamic CPA", planText: "1", models: {}, comment: "" },
          { id: "a1-wheel", name: "Wheel alignment", planText: "1", models: {}, comment: "" },
          {
            id: "a1-30laps",
            name: "\u0422\u0435\u0441\u0442 30 \u043A\u0440\u0443\u0433\u043E\u0432",
            planText: "1 \u0432 \u043D\u0435\u0434.(\u0441\u043C\u0435\u043D\u0430 \u0410 \u043F\u043E \u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A\u0430\u043C, \u0441\u043C\u0435\u043D\u0430 \u0411 \u043F\u043E \u0441\u0440\u0435\u0434\u0430\u043C)",
            models: {},
            comment: ""
          }
        ]
      },
      {
        id: "auditor-2",
        defaultLabel: "\u0410\u0443\u0434\u0438\u0442\u043E\u0440 2",
        auditorName: "",
        activities: [
          { id: "a2-bip", name: "BIP audit", planText: "1 (\u043F\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0443)", models: {}, comment: "" },
          { id: "a2-tork", name: "Tork", planText: "1", models: {}, comment: "" },
          { id: "a2-emark", name: "Emark", planText: "1", models: {}, comment: "" },
          {
            id: "a2-airflow",
            name: "Airflow VOW/Airflow BIP",
            planText: "1/1 \u0432 \u043D\u0435\u0434.",
            models: {},
            comment: ""
          },
          {
            id: "a2-pipeline",
            name: "Pipeline audit",
            planText: "1 \u0432 \u043D\u0435\u0434.(\u0441\u043C\u0435\u043D\u0430 \u0410 \u043F\u043E \u0432\u0442\u043E\u0440\u043D\u0438\u043A\u0430\u043C, \u0441\u043C\u0435\u043D\u0430 \u0411 \u043F\u043E \u0447\u0435\u0442\u0432\u0435\u0440\u0433\u0430\u043C)",
            models: {},
            comment: ""
          }
        ]
      },
      {
        id: "auditor-3",
        defaultLabel: "\u0410\u0443\u0434\u0438\u0442\u043E\u0440 3",
        auditorName: "",
        activities: [
          { id: "a3-static", name: "Static CPA (+\u0434\u0443\u0448)", planText: "1", models: {}, comment: "" },
          { id: "a3-dynamic", name: "Dynamic CPA", planText: "1", models: {}, comment: "" },
          { id: "a3-battery", name: "Battery audit", planText: "1", models: {}, comment: "" },
          { id: "a3-velocity", name: "Velosity", planText: "1", models: {}, comment: "" }
        ]
      }
    ],
    generalInfo: ""
  };
}
function parseNumericValue(raw) {
  const cleaned = raw.replace(",", ".").replace(/[^\d.-]/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) && n > 0 ? n : 0;
}
function isModelEntryFilled(entry) {
  if (!entry) return false;
  return Boolean(entry.fact.trim() || entry.defects.trim() || entry.points.trim());
}
function calculateShiftPlanStats(plan) {
  let completedActivities = 0;
  let totalActivities = 0;
  let totalFact = 0;
  let totalPoints = 0;
  for (const auditor of plan.auditors) {
    for (const activity of auditor.activities) {
      totalActivities += 1;
      let activityHasFact = false;
      for (const model of SHIFT_MODELS) {
        const entry = activity.models[model];
        if (!entry) continue;
        const factVal = parseNumericValue(entry.fact);
        const ptsVal = parseNumericValue(entry.points);
        if (factVal > 0 || isModelEntryFilled(entry)) {
          activityHasFact = true;
        }
        totalFact += factVal;
        totalPoints += ptsVal;
      }
      if (activityHasFact || activity.comment.trim().length > 0) {
        completedActivities += 1;
      }
    }
  }
  return {
    completedActivities,
    totalActivities,
    totalFact,
    totalPoints
  };
}
function sanitizeShiftPlanPayload(raw) {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw;
  if (typeof obj.date !== "string" || !obj.date.trim()) return null;
  const shift = obj.shift === "\u0411" || obj.shift === "\u0412" ? obj.shift : "\u0410";
  if (!Array.isArray(obj.auditors) || obj.auditors.length === 0) return null;
  const base = createEmptyShiftPlan(obj.date.trim(), shift);
  const auditors = base.auditors.map((baseAud, aIdx) => {
    const srcAud = obj.auditors?.[aIdx];
    if (!srcAud || typeof srcAud !== "object") return baseAud;
    const activities = baseAud.activities.map((baseAct, actIdx) => {
      const srcAct = srcAud.activities?.[actIdx];
      if (!srcAct || typeof srcAct !== "object") return baseAct;
      const models = {};
      if (srcAct.models && typeof srcAct.models === "object") {
        for (const m of SHIFT_MODELS) {
          const entry = srcAct.models[m];
          if (entry && typeof entry === "object") {
            models[m] = {
              fact: typeof entry.fact === "string" ? entry.fact : "",
              defects: typeof entry.defects === "string" ? entry.defects : "",
              points: typeof entry.points === "string" ? entry.points : ""
            };
          }
        }
      }
      return {
        ...baseAct,
        models,
        comment: typeof srcAct.comment === "string" ? srcAct.comment : ""
      };
    });
    return {
      ...baseAud,
      auditorName: typeof srcAud.auditorName === "string" ? srcAud.auditorName : "",
      activities
    };
  });
  return {
    id: typeof obj.id === "string" ? obj.id : void 0,
    date: obj.date.trim(),
    shift,
    auditors,
    generalInfo: typeof obj.generalInfo === "string" ? obj.generalInfo : ""
  };
}

// src/server/mysqlSchema.ts
import fs from "node:fs";
import { fileURLToPath } from "node:url";
var MYSQL_SCHEMA_PATH = fileURLToPath(
  new URL("./schema.sql", import.meta.url)
);
function readMysqlSchemaSql() {
  return fs.readFileSync(MYSQL_SCHEMA_PATH, "utf8");
}

// src/server/apiKeyCrypto.ts
import crypto from "node:crypto";

// src/utils/apiKeyLogic.ts
var API_KEY_PREFIX = "agm_live_";
var API_KEY_MIN_NAME_LEN = 2;
var API_KEY_MAX_NAME_LEN = 80;
function sanitizeApiKeyName(raw) {
  if (typeof raw !== "string") return "";
  return raw.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}
function normalizeApiKeyScope(raw) {
  if (raw === "read" || raw === "read_write") return raw;
  return null;
}
function sanitizeApiKeyCreatePayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u0430" };
  }
  const obj = body;
  const name = sanitizeApiKeyName(obj.name);
  if (name.length < API_KEY_MIN_NAME_LEN) {
    return {
      ok: false,
      error: `\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043B\u044E\u0447\u0430 (\u043C\u0438\u043D\u0438\u043C\u0443\u043C ${API_KEY_MIN_NAME_LEN} \u0441\u0438\u043C\u0432\u043E\u043B\u0430)`
    };
  }
  if (name.length > API_KEY_MAX_NAME_LEN) {
    return {
      ok: false,
      error: `\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043B\u044E\u0447\u0430 \u043D\u0435 \u0434\u043E\u043B\u0436\u043D\u043E \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0442\u044C ${API_KEY_MAX_NAME_LEN} \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432`
    };
  }
  const scope = obj.scope === void 0 ? "read" : normalizeApiKeyScope(obj.scope);
  if (!scope) {
    return { ok: false, error: "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A\u043B\u044E\u0447\u0430" };
  }
  return { ok: true, data: { name, scope } };
}
function extractApiKeyFromHeaders(headers) {
  const pickHeader = (name) => {
    const val = headers[name] ?? headers[name.toLowerCase()];
    if (typeof val === "string") return val.trim() || null;
    if (Array.isArray(val) && typeof val[0] === "string") return val[0].trim() || null;
    return null;
  };
  const direct = pickHeader("x-api-key");
  if (direct) return direct;
  const auth = pickHeader("authorization");
  if (auth && /^bearer\s+/i.test(auth)) {
    const token = auth.replace(/^bearer\s+/i, "").trim();
    return token || null;
  }
  return null;
}

// src/server/apiKeyCrypto.ts
function generateApiKeyMaterial() {
  const id = `key_${crypto.randomBytes(8).toString("hex")}`;
  const randomToken = crypto.randomBytes(24).toString("base64url");
  const secretKey = `${API_KEY_PREFIX}${randomToken}`;
  const keyPrefix = secretKey.slice(0, API_KEY_PREFIX.length + 6);
  const keyHash = hashApiKey(secretKey);
  return { id, secretKey, keyPrefix, keyHash };
}
function hashApiKey(rawKey) {
  return crypto.createHash("sha256").update(rawKey, "utf8").digest("hex");
}
function verifyApiKeyAgainstHash(rawKey, storedHexHash) {
  if (!rawKey || !storedHexHash) return false;
  if (!/^[a-f0-9]{64}$/i.test(storedHexHash)) return false;
  const computed = Buffer.from(hashApiKey(rawKey), "hex");
  const stored = Buffer.from(storedHexHash, "hex");
  if (computed.length !== stored.length) return false;
  return crypto.timingSafeEqual(computed, stored);
}

// src/server/db.ts
function toIsoString(val) {
  if (val instanceof Date) return val.toISOString();
  return String(val || "");
}
function toMySqlDateTime(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? (/* @__PURE__ */ new Date()).toISOString() : d.toISOString();
}
function mapSummaryRow(row) {
  const docType = row.doc_type === "report" || row.doc_type === "shift_plan" ? row.doc_type : "reaction";
  const status = row.status === "completed" ? "completed" : "draft";
  return {
    id: row.id,
    docType,
    status,
    docDate: row.doc_date || "",
    vin: row.vin || "",
    modelCode: row.model_code || "",
    auditType: row.audit_type || "",
    shiftCode: row.shift_code || "",
    auditorName: row.auditor_name || "",
    responsibleName: row.responsible_name || "",
    workshop: row.workshop || "",
    defectCode: row.defect_code || "",
    defectLevel: row.defect_level || "",
    totalPoints: Number(row.total_points) || 0,
    defectsCount: Number(row.defects_count) || 0,
    factVehicles: Number(row.fact_vehicles) || 0,
    title: row.title || "",
    subtitle: row.subtitle || "",
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at)
  };
}
async function createAutoCarsDb(config) {
  const pool = mysql.createPool({
    ...config,
    charset: "utf8mb4",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    multipleStatements: true
  });
  const schema = readMysqlSchemaSql();
  const requiredTables = Array.from(schema.matchAll(/CREATE TABLE IF NOT EXISTS `(agm_cpa_[a-z_]+)`/gi), (match) => match[1]);
  if (!requiredTables.length) throw new Error("\u0412 schema.sql \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0442\u0430\u0431\u043B\u0438\u0446\u044B CPA");
  const [present] = await pool.query(
    "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_TYPE = 'BASE TABLE' AND TABLE_NAME IN (?)",
    [requiredTables]
  );
  if (present.length !== requiredTables.length) await pool.query(schema);
  return {
    engine: "mysql",
    async listCustomDefects() {
      const [rows] = await pool.execute(
        `SELECT code, zone, category, category_ru, title, scores_json, hints_json
         FROM agm_cpa_custom_defects
         ORDER BY created_at DESC`
      );
      return rows.map((row) => ({
        code: String(row.code),
        zone: String(row.zone),
        category: String(row.category),
        categoryRu: String(row.category_ru),
        title: String(row.title),
        scores: JSON.parse(String(row.scores_json)),
        hints: JSON.parse(String(row.hints_json)),
        isCustom: true
      }));
    },
    async listDeletedCatalogCodes() {
      const [rows] = await pool.execute(
        `SELECT code FROM agm_cpa_deleted_catalog_codes ORDER BY deleted_at DESC`
      );
      return rows.map((r) => String(r.code));
    },
    async upsertCustomDefect(item) {
      const normalized = {
        code: item.code.trim().toUpperCase(),
        zone: item.zone.trim().toUpperCase(),
        category: item.category.trim(),
        categoryRu: item.categoryRu.trim(),
        title: item.title.trim(),
        scores: item.scores,
        hints: item.hints,
        isCustom: true
      };
      await pool.execute(`DELETE FROM agm_cpa_deleted_catalog_codes WHERE code = ?`, [normalized.code]);
      await pool.execute(
        `INSERT INTO agm_cpa_custom_defects (code, zone, category, category_ru, title, scores_json, hints_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           zone = VALUES(zone),
           category = VALUES(category),
           category_ru = VALUES(category_ru),
           title = VALUES(title),
           scores_json = VALUES(scores_json),
           hints_json = VALUES(hints_json)`,
        [
          normalized.code,
          normalized.zone,
          normalized.category,
          normalized.categoryRu,
          normalized.title,
          JSON.stringify(normalized.scores),
          JSON.stringify(normalized.hints),
          toMySqlDateTime((/* @__PURE__ */ new Date()).toISOString())
        ]
      );
      return normalized;
    },
    async deleteCustomDefect(code, markHidden = false) {
      const normalizedCode = code.trim().toUpperCase();
      const [result] = await pool.execute(
        `DELETE FROM agm_cpa_custom_defects WHERE code = ?`,
        [normalizedCode]
      );
      if (markHidden) {
        await pool.execute(
          `INSERT INTO agm_cpa_deleted_catalog_codes (code, deleted_at)
           VALUES (?, ?)
           ON DUPLICATE KEY UPDATE deleted_at = VALUES(deleted_at)`,
          [normalizedCode, toMySqlDateTime((/* @__PURE__ */ new Date()).toISOString())]
        );
        return true;
      }
      return result.affectedRows > 0;
    },
    async listShiftPlans() {
      const [rows] = await pool.execute(
        `SELECT id, plan_date, shift_code, total_fact, total_points, auditor_names, updated_at
         FROM agm_cpa_shift_plans
         ORDER BY plan_date DESC, updated_at DESC`
      );
      return rows.map((r) => ({
        id: String(r.id),
        date: String(r.plan_date),
        shift: r.shift_code === "\u0411" || r.shift_code === "\u0412" ? r.shift_code : "\u0410",
        totalFact: Number(r.total_fact) || 0,
        totalPoints: Number(r.total_points) || 0,
        auditorNames: String(r.auditor_names || ""),
        updatedAt: toIsoString(r.updated_at)
      }));
    },
    async getShiftPlan(id) {
      const [rows] = await pool.execute(
        `SELECT payload_json FROM agm_cpa_shift_plans WHERE id = ?`,
        [id]
      );
      if (rows.length === 0) return null;
      try {
        return sanitizeShiftPlanPayload(JSON.parse(String(rows[0].payload_json)));
      } catch {
        return null;
      }
    },
    async upsertShiftPlan(input) {
      const [existingRows] = await pool.execute(
        `SELECT id FROM agm_cpa_shift_plans WHERE plan_date = ? AND shift_code = ?`,
        [input.date, input.shift]
      );
      const id = existingRows.length > 0 ? String(existingRows[0].id) : input.id || `plan-${input.date}-${input.shift}`;
      const savedPlan = { ...input, id };
      const stats = calculateShiftPlanStats(savedPlan);
      const auditorNames = savedPlan.auditors.map((a) => a.auditorName.trim()).filter(Boolean).join(", ");
      const updatedIso = (/* @__PURE__ */ new Date()).toISOString();
      await pool.execute(
        `INSERT INTO agm_cpa_shift_plans (id, plan_date, shift_code, total_fact, total_points, auditor_names, payload_json, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           plan_date = VALUES(plan_date),
           shift_code = VALUES(shift_code),
           total_fact = VALUES(total_fact),
           total_points = VALUES(total_points),
           auditor_names = VALUES(auditor_names),
           payload_json = VALUES(payload_json),
           updated_at = VALUES(updated_at)`,
        [
          id,
          savedPlan.date,
          savedPlan.shift,
          stats.totalFact,
          stats.totalPoints,
          auditorNames,
          JSON.stringify(savedPlan),
          toMySqlDateTime(updatedIso)
        ]
      );
      return {
        plan: savedPlan,
        summary: {
          id,
          date: savedPlan.date,
          shift: savedPlan.shift,
          totalFact: stats.totalFact,
          totalPoints: stats.totalPoints,
          auditorNames,
          updatedAt: updatedIso
        }
      };
    },
    async deleteShiftPlan(id) {
      const [result] = await pool.execute(
        `DELETE FROM agm_cpa_shift_plans WHERE id = ?`,
        [id]
      );
      return result.affectedRows > 0;
    },
    async listHistoryDocuments(filters) {
      const conditions = [];
      const params = [];
      if (filters?.status === "draft" || filters?.status === "completed") {
        conditions.push("status = ?");
        params.push(filters.status);
      }
      if (filters?.docType === "reaction" || filters?.docType === "report" || filters?.docType === "shift_plan") {
        conditions.push("doc_type = ?");
        params.push(filters.docType);
      }
      if (filters?.q && filters.q.trim()) {
        conditions.push("search_text LIKE ?");
        params.push(`%${filters.q.trim().toLowerCase()}%`);
      }
      const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
      const [rows] = await pool.execute(
        `SELECT id, doc_type, status, doc_date, vin, model_code, audit_type, shift_code,
                auditor_name, responsible_name, workshop, defect_code, defect_level,
                total_points, defects_count, fact_vehicles, title, subtitle,
                created_at, updated_at
         FROM agm_cpa_documents
         ${whereSql}
         ORDER BY updated_at DESC
         LIMIT 300`,
        params
      );
      return rows.map(mapSummaryRow);
    },
    async getHistoryDocument(id) {
      const [rows] = await pool.execute(
        `SELECT id, doc_type, status, doc_date, vin, model_code, audit_type, shift_code,
                auditor_name, responsible_name, workshop, defect_code, defect_level,
                total_points, defects_count, fact_vehicles, title, subtitle, payload_json,
                created_at, updated_at
         FROM agm_cpa_documents
         WHERE id = ?`,
        [id]
      );
      if (rows.length === 0) return null;
      const row = rows[0];
      try {
        return {
          ...mapSummaryRow(row),
          payload: JSON.parse(String(row.payload_json))
        };
      } catch {
        return null;
      }
    },
    async upsertHistoryDocument(input) {
      const nowIso3 = (/* @__PURE__ */ new Date()).toISOString();
      const nowSql = toMySqlDateTime(nowIso3);
      const conn = await pool.getConnection();
      let createdIso = nowIso3;
      try {
        await conn.beginTransaction();
        const [existing] = await conn.execute(
          `SELECT created_at FROM agm_cpa_documents WHERE id = ?`,
          [input.id]
        );
        if (existing.length > 0) {
          createdIso = toIsoString(existing[0].created_at);
        }
        await conn.execute(
          `INSERT INTO agm_cpa_documents (
             id, doc_type, status, doc_date, vin, model_code, audit_type, shift_code,
             auditor_name, responsible_name, workshop, defect_code, defect_level,
             total_points, defects_count, fact_vehicles, title, subtitle, search_text,
             payload_json, created_at, updated_at
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             doc_type = VALUES(doc_type),
             status = VALUES(status),
             doc_date = VALUES(doc_date),
             vin = VALUES(vin),
             model_code = VALUES(model_code),
             audit_type = VALUES(audit_type),
             shift_code = VALUES(shift_code),
             auditor_name = VALUES(auditor_name),
             responsible_name = VALUES(responsible_name),
             workshop = VALUES(workshop),
             defect_code = VALUES(defect_code),
             defect_level = VALUES(defect_level),
             total_points = VALUES(total_points),
             defects_count = VALUES(defects_count),
             fact_vehicles = VALUES(fact_vehicles),
             title = VALUES(title),
             subtitle = VALUES(subtitle),
             search_text = VALUES(search_text),
             payload_json = VALUES(payload_json),
             updated_at = VALUES(updated_at)`,
          [
            input.id,
            input.docType,
            input.status,
            input.docDate,
            input.vin,
            input.modelCode,
            input.auditType,
            input.shiftCode,
            input.auditorName,
            input.responsibleName,
            input.workshop,
            input.defectCode,
            input.defectLevel,
            input.totalPoints,
            input.defectsCount,
            input.factVehicles,
            input.title,
            input.subtitle,
            input.searchText,
            JSON.stringify(input.payload),
            toMySqlDateTime(createdIso),
            nowSql
          ]
        );
        await conn.execute(`DELETE FROM agm_cpa_audit_defects WHERE document_id = ?`, [input.id]);
        for (const d of input.defects) {
          await conn.execute(
            `INSERT INTO agm_cpa_audit_defects (
               document_id, doc_date, vin, model_code, audit_type, standard_code, defect_level,
               score, category, workshop, defect_area, description, auditor_name, responsible_name,
               status, created_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              input.id,
              d.docDate,
              d.vin,
              d.modelCode,
              d.auditType,
              d.standardCode,
              d.defectLevel,
              d.score,
              d.category,
              d.workshop,
              d.defectArea,
              d.description,
              d.auditorName,
              d.responsibleName,
              input.status,
              nowSql
            ]
          );
        }
        await conn.commit();
      } catch (err) {
        await conn.rollback();
        throw err;
      } finally {
        conn.release();
      }
      return {
        id: input.id,
        docType: input.docType,
        status: input.status,
        docDate: input.docDate,
        vin: input.vin,
        modelCode: input.modelCode,
        auditType: input.auditType,
        shiftCode: input.shiftCode,
        auditorName: input.auditorName,
        responsibleName: input.responsibleName,
        workshop: input.workshop,
        defectCode: input.defectCode,
        defectLevel: input.defectLevel,
        totalPoints: input.totalPoints,
        defectsCount: input.defectsCount,
        factVehicles: input.factVehicles,
        title: input.title,
        subtitle: input.subtitle,
        createdAt: createdIso,
        updatedAt: nowIso3
      };
    },
    async deleteHistoryDocument(id) {
      const [result] = await pool.execute(
        `DELETE FROM agm_cpa_documents WHERE id = ?`,
        [id]
      );
      return result.affectedRows > 0;
    },
    async listNormalizedDefectsByDocument(documentId) {
      const [rows] = await pool.execute(
        `SELECT document_id, doc_date, vin, model_code, audit_type, standard_code, defect_level,
                score, category, workshop, defect_area, description, auditor_name, responsible_name, status
         FROM agm_cpa_audit_defects
         WHERE document_id = ?
         ORDER BY id ASC`,
        [documentId]
      );
      return rows.map((r) => ({
        documentId: String(r.document_id),
        docDate: String(r.doc_date),
        vin: String(r.vin),
        modelCode: String(r.model_code),
        auditType: String(r.audit_type),
        standardCode: String(r.standard_code),
        defectLevel: String(r.defect_level),
        score: Number(r.score) || 0,
        category: String(r.category),
        workshop: String(r.workshop),
        defectArea: String(r.defect_area),
        description: String(r.description),
        auditorName: String(r.auditor_name),
        responsibleName: String(r.responsible_name),
        status: r.status === "completed" ? "completed" : "draft"
      }));
    },
    async listAllNormalizedDefects(filters) {
      const hasStatus = filters?.status === "draft" || filters?.status === "completed";
      const [rows] = hasStatus ? await pool.execute(
        `SELECT document_id, doc_date, vin, model_code, audit_type, standard_code, defect_level,
                    score, category, workshop, defect_area, description, auditor_name, responsible_name, status
             FROM agm_cpa_audit_defects
             WHERE status = ?
             ORDER BY id DESC
             LIMIT 2000`,
        [filters.status]
      ) : await pool.execute(
        `SELECT document_id, doc_date, vin, model_code, audit_type, standard_code, defect_level,
                    score, category, workshop, defect_area, description, auditor_name, responsible_name, status
             FROM agm_cpa_audit_defects
             ORDER BY id DESC
             LIMIT 2000`
      );
      return rows.map((r) => ({
        documentId: String(r.document_id),
        docDate: String(r.doc_date),
        vin: String(r.vin),
        modelCode: String(r.model_code),
        auditType: String(r.audit_type),
        standardCode: String(r.standard_code),
        defectLevel: String(r.defect_level),
        score: Number(r.score) || 0,
        category: String(r.category),
        workshop: String(r.workshop),
        defectArea: String(r.defect_area),
        description: String(r.description),
        auditorName: String(r.auditor_name),
        responsibleName: String(r.responsible_name),
        status: r.status === "completed" ? "completed" : "draft"
      }));
    },
    async listApiKeys() {
      const [rows] = await pool.execute(
        `SELECT id, name, key_prefix, scope, created_at, last_used_at
         FROM agm_cpa_api_keys
         ORDER BY created_at DESC`
      );
      return rows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        keyPrefix: String(r.key_prefix),
        scope: r.scope === "read_write" ? "read_write" : "read",
        createdAt: toIsoString(r.created_at),
        lastUsedAt: r.last_used_at ? toIsoString(r.last_used_at) : null
      }));
    },
    async createApiKey(input) {
      const material = generateApiKeyMaterial();
      const createdAt = (/* @__PURE__ */ new Date()).toISOString();
      await pool.execute(
        `INSERT INTO agm_cpa_api_keys (id, name, key_prefix, key_hash, scope, created_at, last_used_at)
         VALUES (?, ?, ?, ?, ?, ?, NULL)`,
        [
          material.id,
          input.name,
          material.keyPrefix,
          material.keyHash,
          input.scope,
          toMySqlDateTime(createdAt)
        ]
      );
      return {
        key: {
          id: material.id,
          name: input.name,
          keyPrefix: material.keyPrefix,
          scope: input.scope,
          createdAt,
          lastUsedAt: null
        },
        secretKey: material.secretKey
      };
    },
    async deleteApiKey(id) {
      const [result] = await pool.execute(
        `DELETE FROM agm_cpa_api_keys WHERE id = ?`,
        [id]
      );
      return result.affectedRows > 0;
    },
    async verifyAndTouchApiKey(rawKey) {
      const trimmed = rawKey.trim();
      if (!trimmed) return null;
      const candidateHash = hashApiKey(trimmed);
      const [rows] = await pool.execute(
        `SELECT id, name, key_prefix, key_hash, scope, created_at, last_used_at
         FROM agm_cpa_api_keys
         WHERE key_hash = ?`,
        [candidateHash]
      );
      if (rows.length === 0) return null;
      const row = rows[0];
      if (!verifyApiKeyAgainstHash(trimmed, String(row.key_hash))) {
        return null;
      }
      const nowIso3 = (/* @__PURE__ */ new Date()).toISOString();
      await pool.execute(`UPDATE agm_cpa_api_keys SET last_used_at = ? WHERE id = ?`, [
        toMySqlDateTime(nowIso3),
        String(row.id)
      ]);
      return {
        id: String(row.id),
        name: String(row.name),
        keyPrefix: String(row.key_prefix),
        scope: row.scope === "read_write" ? "read_write" : "read",
        createdAt: toIsoString(row.created_at),
        lastUsedAt: nowIso3
      };
    },
    async close() {
      await pool.end();
    }
  };
}

// src/utils/historyLogic.ts
function clampText(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}
function buildReactionHistoryInput(id, data, status) {
  const score = data.defectLevel ? levelToScore(data.defectLevel) : 0;
  const vin = clampText(data.vin.toUpperCase(), 32);
  const modelCode = clampText(data.model, 64);
  const defectCode = clampText(data.defectCode.toUpperCase(), 32);
  const defectLevel = clampText(data.defectLevel, 16);
  const workshop = clampText(data.workshop, 64);
  const responsibleName = clampText(data.responsibleName, 120);
  const auditType = clampText(data.auditType || "Static CPA", 64);
  const docDate = clampText(data.date, 32);
  const titleParts = [modelCode || "\u0410\u0432\u0442\u043E", vin || (defectCode ? `\u041A\u043E\u0434 ${defectCode}` : formatDateRu(docDate) || "\u0411\u0435\u0437 VIN")];
  const title = clampText(titleParts.filter(Boolean).join(" \xB7 "), 180);
  const subtitle = clampText(
    [
      defectCode && defectLevel ? `${defectCode} (${defectLevel})` : defectCode || defectLevel,
      data.auditorComment || data.category || workshop
    ].filter(Boolean).join(" \u2014 "),
    240
  );
  const defects = defectCode || data.auditorComment.trim() || defectLevel ? [
    {
      documentId: id,
      docDate,
      vin,
      modelCode,
      auditType,
      standardCode: defectCode,
      defectLevel,
      score,
      category: clampText(data.category, 64),
      workshop,
      defectArea: clampText(data.auditorComment.split("\u2014")[0] || "", 160),
      description: clampText(data.auditorComment, 500),
      auditorName: "",
      responsibleName,
      status
    }
  ] : [];
  const searchText = [
    "\u043B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F",
    status === "draft" ? "\u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A" : "\u0433\u043E\u0442\u043E\u0432\u043E",
    docDate,
    formatDateRu(docDate),
    vin,
    modelCode,
    auditType,
    defectCode,
    defectLevel,
    data.category,
    workshop,
    data.auditorComment,
    responsibleName,
    data.rootCause
  ].filter(Boolean).join(" ").toLowerCase();
  return {
    id,
    docType: "reaction",
    status,
    docDate,
    vin,
    modelCode,
    auditType,
    shiftCode: "",
    auditorName: "",
    responsibleName,
    workshop,
    defectCode,
    defectLevel,
    totalPoints: score,
    defectsCount: defects.length,
    factVehicles: vin || modelCode ? 1 : 0,
    title,
    subtitle,
    searchText,
    payload: data,
    defects
  };
}
function sanitizeHistoryUpsertBody(raw) {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw;
  const id = clampText(obj.id, 80);
  const docType = obj.docType;
  const status = obj.status;
  if (!id || docType !== "reaction" && docType !== "report" && docType !== "shift_plan" || status !== "draft" && status !== "completed" || !obj.payload || typeof obj.payload !== "object") {
    return null;
  }
  const rawDefects = Array.isArray(obj.defects) ? obj.defects : [];
  const defects = rawDefects.filter((d) => Boolean(d && typeof d === "object")).slice(0, 200).map((d) => ({
    documentId: id,
    docDate: clampText(d.docDate ?? obj.docDate, 32),
    vin: clampText(d.vin ?? obj.vin, 32),
    modelCode: clampText(d.modelCode ?? obj.modelCode, 64),
    auditType: clampText(d.auditType ?? obj.auditType, 64),
    standardCode: clampText(d.standardCode, 32),
    defectLevel: clampText(d.defectLevel, 16),
    score: Number.isFinite(Number(d.score)) ? Math.max(0, Math.round(Number(d.score))) : 0,
    category: clampText(d.category, 64),
    workshop: clampText(d.workshop, 64),
    defectArea: clampText(d.defectArea, 160),
    description: clampText(d.description, 500),
    auditorName: clampText(d.auditorName ?? obj.auditorName, 120),
    responsibleName: clampText(d.responsibleName ?? obj.responsibleName, 120),
    status
  }));
  return {
    id,
    docType,
    status,
    docDate: clampText(obj.docDate, 32),
    vin: clampText(obj.vin, 32),
    modelCode: clampText(obj.modelCode, 64),
    auditType: clampText(obj.auditType, 64),
    shiftCode: clampText(obj.shiftCode, 8),
    auditorName: clampText(obj.auditorName, 200),
    responsibleName: clampText(obj.responsibleName, 120),
    workshop: clampText(obj.workshop, 64),
    defectCode: clampText(obj.defectCode, 32),
    defectLevel: clampText(obj.defectLevel, 16),
    totalPoints: Number.isFinite(Number(obj.totalPoints)) ? Math.max(0, Math.round(Number(obj.totalPoints))) : 0,
    defectsCount: Number.isFinite(Number(obj.defectsCount)) ? Math.max(0, Math.round(Number(obj.defectsCount))) : 0,
    factVehicles: Number.isFinite(Number(obj.factVehicles)) ? Math.max(0, Math.round(Number(obj.factVehicles))) : 0,
    title: clampText(obj.title, 180) || "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 AGM",
    subtitle: clampText(obj.subtitle, 240),
    searchText: clampText(obj.searchText, 4e3),
    payload: obj.payload,
    defects
  };
}

// src/server/webAuth.ts
import crypto2 from "node:crypto";
var SESSION_COOKIE = "cpa_session";
var SESSION_TTL_MS = 8 * 60 * 60 * 1e3;
var LOGIN_WINDOW_MS = 10 * 60 * 1e3;
var LOGIN_LOCK_MS = 10 * 60 * 1e3;
var MAX_LOGIN_FAILURES = Number(process.env.CPA_PASSWORD_MAX_ATTEMPTS) || 10;
var MAX_TRACKED_IPS = 5e3;
var sessions = /* @__PURE__ */ new Map();
var loginFailures = /* @__PURE__ */ new Map();
var warnedMissing = /* @__PURE__ */ new Set();
function digest(value) {
  return crypto2.createHash("sha256").update(value, "utf8").digest();
}
function timingSafeTextEqual(a, b) {
  return crypto2.timingSafeEqual(digest(a), digest(b));
}
function passwordFromEnv(name) {
  const value = process.env[name]?.trim();
  if (value) return value;
  if (!warnedMissing.has(name)) {
    warnedMissing.add(name);
    console.warn(
      `[CPA] ${name} \u043D\u0435 \u0437\u0430\u0434\u0430\u043D \u0432 .env \u2014 \u0432\u0445\u043E\u0434 \u0441 \u044D\u0442\u043E\u0439 \u0440\u043E\u043B\u044C\u044E \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D. \u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C \u0432 server/.env \u0438 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.`
    );
  }
  return crypto2.randomBytes(32).toString("hex");
}
var ROLE_PASSWORDS = {
  lead: process.env.BRIGADE_PASSWORD || passwordFromEnv("CPA_LEAD_PASSWORD"),
  auditor: process.env.MBS_WORKSPACE_PASSWORD || process.env.IMPORT_PASSWORD || passwordFromEnv("CPA_AUDITOR_PASSWORD"),
  viewer: passwordFromEnv("CPA_VIEWER_PASSWORD")
};
function shareTokenFromEnv() {
  return process.env.CPA_SHARE_TOKEN?.trim() || "";
}
function capabilitiesFor(role) {
  if (role === "lead") {
    return {
      editData: true,
      editRegistry: true,
      manageChecklists: true,
      managePlans: true,
      manageMail: true,
      viewAll: true
    };
  }
  if (role === "auditor") {
    return {
      editData: true,
      editRegistry: true,
      manageChecklists: false,
      managePlans: false,
      manageMail: false,
      viewAll: true
    };
  }
  return {
    editData: false,
    editRegistry: false,
    manageChecklists: false,
    managePlans: false,
    manageMail: false,
    viewAll: true
  };
}
function parseCookie(cookieHeader, name) {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}
function pruneSessions(now = Date.now()) {
  for (const [token, entry] of sessions) {
    if (entry.expiresAt <= now) sessions.delete(token);
  }
}
function clientIp(req) {
  return req.ip || req.socket.remoteAddress || "unknown";
}
function currentFailureState(ip, now) {
  const state = loginFailures.get(ip);
  if (!state) return null;
  if (state.lockedUntil > now) return state;
  state.times = state.times.filter((time) => now - time < LOGIN_WINDOW_MS);
  if (state.times.length === 0) {
    loginFailures.delete(ip);
    return null;
  }
  return state;
}
function noteLoginFailure(ip) {
  const now = Date.now();
  const state = currentFailureState(ip, now) || { times: [], lockedUntil: 0 };
  state.times = state.times.filter((time) => now - time < LOGIN_WINDOW_MS);
  state.times.push(now);
  if (state.times.length >= MAX_LOGIN_FAILURES) {
    state.lockedUntil = now + LOGIN_LOCK_MS;
    state.times = [];
  }
  loginFailures.set(ip, state);
  if (loginFailures.size > MAX_TRACKED_IPS) {
    const cutoff = now - LOGIN_WINDOW_MS;
    for (const [key, entry] of loginFailures) {
      if (entry.lockedUntil <= now && entry.times.every((time) => time < cutoff)) {
        loginFailures.delete(key);
      }
    }
  }
}
function clearLoginFailures(ip) {
  loginFailures.delete(ip);
}
function requestIsSecure(req) {
  return req.secure || process.env.CPA_HTTPS === "1";
}
function setSessionCookie(req, res, token) {
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: requestIsSecure(req),
    maxAge: SESSION_TTL_MS,
    path: "/api/agm-cpa/"
  });
}
function clearSessionCookie(req, res) {
  res.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    sameSite: "strict",
    secure: requestIsSecure(req),
    path: "/api/agm-cpa/"
  });
}
function sessionToken(req) {
  return parseCookie(req.headers.cookie, SESSION_COOKIE);
}
function sessionForRequest(req) {
  const token = sessionToken(req);
  if (!token) return null;
  const entry = sessions.get(token);
  if (!entry || entry.expiresAt <= Date.now()) {
    if (entry) sessions.delete(token);
    return null;
  }
  return { role: entry.role, token };
}
function roleOfRequest(req) {
  return sessionForRequest(req)?.role || null;
}
function publicShareUrl(req) {
  const token = shareTokenFromEnv();
  if (!token) return void 0;
  const base = process.env.CPA_PUBLIC_URL?.trim().replace(/\/+$/, "") || `${req.protocol}://${req.get("host")}`;
  return `${base}/cpa/share/${encodeURIComponent(token)}`;
}
function shareTokenIsValid(raw) {
  const expected = shareTokenFromEnv();
  if (!expected || !raw) return false;
  return timingSafeTextEqual(raw, expected);
}
function publicShareTokenConfigured() {
  return Boolean(shareTokenFromEnv());
}
function smtpIsConfigured() {
  return Boolean(process.env.SMTP_HOST?.trim());
}
function authStatusFor(req, authorizedRole) {
  const shareEnabled = publicShareTokenConfigured();
  return {
    authorized: Boolean(authorizedRole),
    role: authorizedRole,
    capabilities: authorizedRole ? capabilitiesFor(authorizedRole) : {
      editData: false,
      editRegistry: false,
      manageChecklists: false,
      managePlans: false,
      manageMail: false,
      viewAll: false
    },
    shareEnabled,
    ...authorizedRole === "lead" && shareEnabled ? { shareUrl: publicShareUrl(req) } : {},
    smtpConfigured: smtpIsConfigured(),
    mail: authorizedRole ? {
      reactionTo: parseAddressList(process.env.CPA_REACTION_EMAIL_TO),
      dailyTo: parseAddressList(process.env.CPA_DAILY_EMAIL_TO),
      planTo: parseAddressList(process.env.CPA_PLAN_EMAIL_TO)
    } : { reactionTo: [], dailyTo: [], planTo: [] }
  };
}
function parseAddressList(raw) {
  if (!raw) return [];
  return raw.split(/[;,]/).map((part) => part.trim()).filter(Boolean);
}
function registerAuthRoutes(app) {
  app.get("/api/auth/session", (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const session = sessionForRequest(req);
    res.json(authStatusFor(req, session?.role || null));
  });
  app.post("/api/auth/login", (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    if (req.is("application/json") === false) {
      res.status(415).json({ error: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F JSON" });
      return;
    }
    const rawPassword = req.body?.password;
    if (typeof rawPassword !== "string" || rawPassword.length === 0) {
      res.status(400).json({ error: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u0430" });
      return;
    }
    const ip = clientIp(req);
    const now = Date.now();
    const failure = currentFailureState(ip, now);
    if (failure && failure.lockedUntil > now) {
      const minutes = Math.ceil((failure.lockedUntil - now) / 6e4);
      res.status(429).json({
        error: `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u0445 \u043F\u043E\u043F\u044B\u0442\u043E\u043A. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 ${minutes} \u043C\u0438\u043D.`
      });
      return;
    }
    const order = ["auditor", "lead", "viewer"];
    let matched = null;
    for (const role of order) {
      if (timingSafeTextEqual(rawPassword, ROLE_PASSWORDS[role])) {
        matched = role;
        break;
      }
    }
    if (!matched) {
      noteLoginFailure(ip);
      res.status(403).json({ error: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u0430" });
      return;
    }
    clearLoginFailures(ip);
    pruneSessions(now);
    const token = crypto2.randomBytes(32).toString("hex");
    sessions.set(token, { role: matched, expiresAt: now + SESSION_TTL_MS });
    setSessionCookie(req, res, token);
    res.json({ ok: true, role: matched, capabilities: capabilitiesFor(matched) });
  });
  app.post("/api/auth/logout", (req, res) => {
    const token = sessionToken(req);
    if (token) sessions.delete(token);
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });
}
var PUBLIC_API_PATHS = ["/api/health", "/api/auth/", "/api/public/", "/api/integration/"];
function installAuthGate(app) {
  app.use((req, res, next) => {
    if (!req.path.startsWith("/api/")) {
      next();
      return;
    }
    if (PUBLIC_API_PATHS.some((prefix) => req.path.startsWith(prefix))) {
      next();
      return;
    }
    res.setHeader("Cache-Control", "no-store");
    const session = sessionForRequest(req);
    if (!session) {
      res.status(401).json({ error: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u0430." });
      return;
    }
    if (session.role === "viewer") {
      const viewerAllowed = [
        "/api/cpa/meta",
        "/api/cpa/dashboard",
        "/api/cpa/spc",
        "/api/cpa/reports/period"
      ];
      if (!viewerAllowed.some((prefix) => req.path.startsWith(prefix))) {
        res.status(403).json({
          error: "\u0420\u043E\u043B\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u0438\u043C\u0435\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u0442\u043E\u043B\u044C\u043A\u043E \u043A \u0434\u0430\u0448\u0431\u043E\u0440\u0434\u0430\u043C, SPC \u0438 \u043E\u0442\u0447\u0451\u0442\u0430\u043C"
        });
        return;
      }
    }
    next();
  });
}
function requireAnyRole(...roles) {
  return (req, res, next) => {
    const role = roleOfRequest(req);
    if (!role) {
      res.status(401).json({ error: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434" });
      return;
    }
    if (!roles.includes(role)) {
      res.status(403).json({ error: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043F\u0440\u0430\u0432 \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F" });
      return;
    }
    next();
  };
}
var requireLead = requireAnyRole("lead");
var requireEditor = requireAnyRole("lead", "auditor");

// src/server/cpa/cpaStore.ts
import crypto3 from "node:crypto";
import fs2 from "node:fs";
import path from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";

// src/server/mysqlSync.ts
import { Worker } from "node:worker_threads";
var BUFFER_BYTES = 64 * 1024 * 1024;
var QUERY_TIMEOUT_MS = 12e4;
var SyncMysqlDatabase = class {
  constructor(config) {
    this.decoder = new TextDecoder();
    this.closed = false;
    const sab = new SharedArrayBuffer(8 + BUFFER_BYTES);
    this.control = new Int32Array(sab, 0, 2);
    this.data = new Uint8Array(sab, 8);
    this.worker = new Worker(new URL("./mysqlSyncWorker.mjs", import.meta.url), {
      workerData: { config, sab }
    });
    const started = Atomics.wait(this.control, 0, 0, 6e4);
    if (started === "timed-out") {
      void this.worker.terminate();
      throw new Error("MySQL connection timed out");
    }
    const status = Atomics.load(this.control, 0);
    if (status !== 3) {
      const payload = this.readPayload();
      void this.worker.terminate();
      throw new Error(String(payload?.error || `MySQL connection failed (status ${status})`));
    }
    Atomics.store(this.control, 0, 0);
  }
  readPayload() {
    const length = Atomics.load(this.control, 1);
    const text = this.decoder.decode(this.data.subarray(0, Math.max(0, length)));
    try {
      return JSON.parse(text || "null");
    } catch {
      return null;
    }
  }
  call(method, sql, params = []) {
    if (this.closed) throw new Error("MySQL connection is closed");
    Atomics.store(this.control, 1, 0);
    Atomics.store(this.control, 0, 0);
    this.worker.postMessage({
      method,
      sql,
      params: params.map((value) => value === void 0 ? null : value)
    });
    const wait = Atomics.wait(this.control, 0, 0, QUERY_TIMEOUT_MS);
    if (wait === "timed-out") {
      this.closed = true;
      throw new Error("MySQL query timed out");
    }
    const status = Atomics.load(this.control, 0);
    const payload = this.readPayload();
    if (status !== 1) {
      throw new Error(String(payload?.error || `MySQL query failed (status ${status})`));
    }
    return payload;
  }
  exec(sql) {
    this.call("exec", sql);
  }
  prepare(sql) {
    return {
      get: (...params) => this.call("get", sql, params) ?? void 0,
      all: (...params) => this.call("all", sql, params) ?? [],
      run: (...params) => this.call("run", sql, params) ?? { changes: 0, lastInsertRowid: 0 }
    };
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    try {
      this.callClose();
    } catch {
    }
  }
  callClose() {
    Atomics.store(this.control, 0, 0);
    this.worker.postMessage({ method: "close", sql: "", params: [] });
    Atomics.wait(this.control, 0, 0, 5e3);
    void this.worker.terminate();
  }
};

// src/data/cpaConfig.ts
var CPA_AUDIT_TYPES = [
  {
    code: "biw",
    label: "BIW Audit",
    qrrCode: "CPA BIW",
    kind: "report",
    reportType: "BIW Audit",
    planActivity: "Paint body AUDIT",
    active: true
  },
  {
    code: "bip",
    label: "BIP Audit",
    qrrCode: "CPA BIP",
    kind: "report",
    reportType: "BIP Audit",
    planActivity: "Paint body AUDIT",
    active: true
  },
  {
    code: "full_cpa",
    label: "Full CPA",
    qrrCode: "CPA Full",
    kind: "report",
    reportType: "Full CPA",
    planActivity: "Vehicle AUDIT",
    active: true
  },
  {
    code: "static_cpa",
    label: "Static CPA",
    qrrCode: "CPA STAT",
    kind: "report",
    reportType: "Static CPA",
    planActivity: "Vehicle AUDIT",
    active: true
  },
  {
    code: "dynamic_cpa",
    label: "Dynamic CPA",
    qrrCode: "CPA DYN",
    kind: "checklist",
    reportType: "Dynamic CPA",
    planActivity: "Intensive road test 10 KM",
    active: true
  },
  {
    code: "torque",
    label: "Torque",
    qrrCode: "Torque",
    kind: "checklist",
    planActivity: "Critical important torque measurement",
    active: true
  },
  {
    code: "eu_marking",
    label: "EU-marking",
    qrrCode: "EU-marking",
    kind: "checklist",
    active: true
  },
  {
    code: "es_battery",
    label: "ES Battery",
    qrrCode: "ES Battery",
    kind: "measurement",
    active: true
  },
  {
    code: "es_velocity",
    label: "ES Velocity",
    qrrCode: "ES Velocity",
    kind: "measurement",
    active: true
  },
  {
    code: "wa",
    label: "WA",
    qrrCode: "WA",
    kind: "report",
    reportType: "WA",
    planActivity: "Gap & Flush measurement",
    active: true
  },
  {
    code: "laps_30",
    label: "30 \u043A\u0440\u0443\u0433\u043E\u0432",
    qrrCode: "30 \u043A\u0440\u0443\u0433\u043E\u0432",
    kind: "checklist",
    planActivity: "Comparison of parameter changes before/after dynamic road test",
    active: true
  },
  {
    code: "pipeline",
    label: "Pipeline",
    qrrCode: "Pipeline",
    kind: "checklist",
    planActivity: "Pipeline and Harness Measurement",
    active: true
  },
  {
    code: "airflow",
    label: "Airflow",
    qrrCode: "Airflow",
    kind: "measurement",
    planActivity: "Air tightness measurement",
    active: false
  },
  {
    code: "qmr",
    label: "QMR",
    qrrCode: "QMR",
    kind: "reference",
    active: true
  },
  {
    code: "batch_audit",
    label: "Batch Audit",
    qrrCode: "Batch Audit",
    kind: "reference",
    active: true
  },
  {
    code: "hunter",
    label: "Hunter",
    qrrCode: "Hunter",
    kind: "reference",
    active: true
  }
];
var CHECKLIST_AUDIT_TYPES = ["torque", "eu_marking", "dynamic_cpa", "pipeline", "laps_30"];
var CHECKLIST_MODELS = ["All", "MX", "A8", "J6", "J6 4WD", "J7", "J8"];
var CPA_MODELS = ["MX", "A8", "J6", "J7", "J8"];
function qrrCodeForReportType(reportType) {
  const normalized = reportType.trim().toLowerCase();
  const found = CPA_AUDIT_TYPES.find(
    (item) => item.reportType?.toLowerCase() === normalized || item.label.toLowerCase() === normalized || item.qrrCode.toLowerCase() === normalized
  );
  return found?.qrrCode || reportType.trim() || "CPA";
}
var QRR_DEFECT_CLASSES = ["S", "A", "B50", "B30"];
var QRR_AGING_BUCKETS = [
  { code: "0-7", label: "0. \u0414\u043E 7 \u0434\u043D\u0435\u0439", maxDays: 7 },
  { code: "8-14", label: "1. \u0414\u043E 14 \u0434\u043D\u0435\u0439", maxDays: 14 },
  { code: "15-21", label: "2. \u0414\u043E 21 \u0434\u043D\u044F", maxDays: 21 },
  { code: "22-28", label: "3. \u0414\u043E 28 \u0434\u043D\u0435\u0439", maxDays: 28 },
  { code: "29+", label: "4. \u0411\u043E\u043B\u0435\u0435 28 \u0434\u043D\u0435\u0439", maxDays: Number.POSITIVE_INFINITY }
];
function agingBucketForDays(days) {
  if (!Number.isFinite(days) || days <= 7) return QRR_AGING_BUCKETS[0].label;
  if (days <= 14) return QRR_AGING_BUCKETS[1].label;
  if (days <= 21) return QRR_AGING_BUCKETS[2].label;
  if (days <= 28) return QRR_AGING_BUCKETS[3].label;
  return QRR_AGING_BUCKETS[4].label;
}
var QRR_REFERENCE = {
  workshops: ["\u0432\u0445.\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C", "\u043B\u043E\u0433\u0438\u0441\u0442\u0438\u043A\u0430", "\u043E\u043A\u0440\u0430\u0441\u043A\u0430", "\u043F\u0440.\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C", "\u0441\u0431\u043E\u0440\u043A\u0430", "\u0441\u0432\u0430\u0440\u043A\u0430", "\u0446.\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E", "R&D", "VRT"],
  sections: [
    "BSL",
    "BSR",
    "CHASSIS1",
    "CHASSIS2",
    "CHASSIS3",
    "Doorline",
    "Extrawork",
    "FINAL",
    "Finish",
    "IP Line",
    "Logistics Department",
    "Metal Finish",
    "P100 Powertrain",
    "Polish",
    "Quality Department",
    "Sub engine",
    "TC Audit",
    "TRIM"
  ],
  models: ["A8", "J6", "J7", "J8", "MX"],
  classes: ["S", "\u0410", "\u041150", "\u041130"],
  auditTypes: ["Airflow", "CPA BIP", "CPA BIW", "CPA DYN", "CPA Full", "CPA STAT", "QMR", "Torque", "\u0425\u0430\u043D\u0442\u0435\u0440"]
};

// src/data/controlPlan.ts
var phase = (code, label, sample, target) => ({ code, label, sample, target });
var CONTROL_PLAN = [
  {
    activity: "Paint body AUDIT",
    indicator: "Score",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "500"),
      PVS: phase("PVS", "4 cars (PVS)", "2 cars", "450"),
      OS: phase("OS", "20 cars (OS)", "2 cars", "390"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "2 cars", "390")
    },
    massFrequency: "1 time/shift"
  },
  {
    activity: "Air tightness measurement",
    indicator: "Leakage",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "/", "/"),
      PVS: phase("PVS", "4 cars (PVS)", "1 car", "L4/C4:100; V5/V6:130"),
      OS: phase("OS", "20 cars (OS)", "1 car", "L4/C4:100; V5/V6:130"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/month", "L4/C4:100; V5/V6:130")
    },
    massFrequency: "2 cars per shift (VOW)"
  },
  {
    activity: "Critical important torque measurement",
    indicator: "rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "2 cars", "100%"),
      OS: phase("OS", "20 cars (OS)", "2 cars", "100%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/day", "100%")
    },
    massFrequency: "1 car per shift"
  },
  {
    activity: "Gap & Flush measurement",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "90%"),
      PVS: phase("PVS", "4 cars (PVS)", "2 cars", "90%"),
      OS: phase("OS", "20 cars (OS)", "2 cars", "90%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "2 car/week", "90%")
    },
    massFrequency: "5 cars per shift (included in Static CPA)"
  },
  {
    activity: "Intensive road test 10 KM",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "2 cars", "100%"),
      OS: phase("OS", "20 cars (OS)", "2 cars", "100%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/lot", "100%")
    },
    massFrequency: "2 cars per shift"
  },
  {
    activity: "Comparison of parameter changes before/after dynamic road test",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "2 cars", "100%"),
      OS: phase("OS", "20 cars (OS)", "2 cars", "100%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/lot", "100%")
    },
    massFrequency: "2 cars per shift"
  },
  {
    activity: "Shower test 30 mins",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "2 cars", "100%"),
      OS: phase("OS", "20 cars (OS)", "2 cars", "100%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/day", "100%")
    },
    massFrequency: "1 car per shift"
  },
  {
    activity: "Pipeline and Harness Measurement",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "2 cars", "100%"),
      OS: phase("OS", "20 cars (OS)", "2 cars", "100%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/day", "100%")
    },
    massFrequency: "1 car Each model /week"
  },
  {
    activity: "Electrical function verification",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "1 car", "100%"),
      OS: phase("OS", "20 cars (OS)", "1 car", "100%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/lot", "100%")
    },
    massFrequency: "1 car Each model /week"
  },
  {
    activity: "Quiescent current detection",
    indicator: "current value",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "14mA"),
      PVS: phase("PVS", "4 cars (PVS)", "1 car", "14mA"),
      OS: phase("OS", "20 cars (OS)", "1 car", "14mA"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/week", "100%")
    },
    massFrequency: "1 car Each model /week"
  },
  {
    activity: "Vehicle configuration verification",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "1 car", "100%"),
      OS: phase("OS", "20 cars (OS)", "1 car", "100%"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/lot", "100%")
    },
    massFrequency: "1 car Each model /week"
  },
  {
    activity: "EMARK",
    indicator: "pass rate",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "100%"),
      PVS: phase("PVS", "4 cars (PVS)", "/", "/"),
      OS: phase("OS", "20 cars (OS)", "/", "/"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/lot", "100%")
    },
    massFrequency: "1 car Each lot"
  },
  {
    activity: "Vehicle AUDIT",
    indicator: "score",
    phases: {
      VFF: phase("VFF", "1 car (VFF)", "1 car", "850"),
      PVS: phase("PVS", "4 cars (PVS)", "1 car", "750"),
      OS: phase("OS", "20 cars (OS)", "2 car", "700"),
      AFTER_SOP: phase("AFTER_SOP", "afterSOP", "1 car/lot", "700")
    },
    massFrequency: "Full CPA 1 car/Week; Static CPA 5 cars/shift"
  }
];

// src/utils/controlPlanFacts.ts
var CYRILLIC_TO_LATIN = {
  \u0410: "A",
  \u0412: "B",
  \u0415: "E",
  \u041A: "K",
  \u041C: "M",
  \u041D: "H",
  \u041E: "O",
  \u0420: "P",
  \u0421: "C",
  \u0422: "T",
  \u0423: "Y",
  \u0425: "X"
};
function normalizeFactVin(raw) {
  return String(raw ?? "").trim().toUpperCase().replace(/[АВЕКМНОРСТУХ]/g, (letter) => CYRILLIC_TO_LATIN[letter] || letter).replace(/[^A-Z0-9]/g, "");
}
function findRoot(parent, index) {
  let current = index;
  while (parent[current] !== current) {
    parent[current] = parent[parent[current]];
    current = parent[current];
  }
  return current;
}
function union(parent, left, right) {
  const leftRoot = findRoot(parent, left);
  const rightRoot = findRoot(parent, right);
  if (leftRoot !== rightRoot) parent[rightRoot] = leftRoot;
}
function countUniqueFactVins(values) {
  const unique = Array.from(
    new Set(
      Array.from(values).map((value) => normalizeFactVin(value)).filter(Boolean)
    )
  );
  if (unique.length === 0) return 0;
  const indexByValue = /* @__PURE__ */ new Map();
  unique.forEach((value, index) => indexByValue.set(value, index));
  const parent = unique.map((_, index) => index);
  unique.forEach((value, index) => {
    const maxSuffixLength = Math.min(value.length - 1, 17);
    for (let length = maxSuffixLength; length >= 6; length -= 1) {
      const suffix = value.slice(-length);
      const suffixIndex = indexByValue.get(suffix);
      if (suffixIndex !== void 0) union(parent, index, suffixIndex);
    }
  });
  const roots = /* @__PURE__ */ new Set();
  unique.forEach((_, index) => roots.add(findRoot(parent, index)));
  return roots.size;
}

// src/server/cpa/cpaStore.ts
var PROJECT_ROOT = fileURLToPath2(new URL("./", import.meta.url));
var SEED_DIR = path.join(PROJECT_ROOT, "data", "seed");
var SEED_CHECKLISTS_DIR = path.join(SEED_DIR, "checklists");
var REPORT_TIMEZONE = process.env.CPA_REPORT_TIMEZONE?.trim() || "Europe/Moscow";
function nowIso() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function localDateIso(date = /* @__PURE__ */ new Date(), timeZone = REPORT_TIMEZONE) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(date);
    const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${map.year}-${map.month}-${map.day}`;
  } catch {
    return date.toISOString().slice(0, 10);
  }
}
function dayDifference(fromIso, toIso) {
  if (!fromIso || !toIso) return 0;
  const from = Date.parse(`${fromIso.slice(0, 10)}T00:00:00Z`);
  const to = Date.parse(`${toIso.slice(0, 10)}T00:00:00Z`);
  if (!Number.isFinite(from) || !Number.isFinite(to)) return 0;
  return Math.max(0, Math.round((to - from) / 864e5));
}
function normalizeDate(value) {
  if (typeof value !== "string") return "";
  const match = value.trim().match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : value.trim();
}
function normalizeStatus(value) {
  const text = String(value || "").toLowerCase();
  return text.includes("\u0437\u0430\u043A\u0440\u044B") ? "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" : "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435";
}
function cleanText(value, maxLen = 500) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, maxLen);
}
function jsonParse(raw, fallback) {
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function classCodeOrEmpty(raw) {
  const text = String(raw || "").trim().toUpperCase().replace(/Б/g, "B").replace(/А/g, "A");
  if (!text) return "";
  if (text === "S" || text === "A" || text === "B50" || text === "B30") return text;
  return "";
}
function normalizeCategoryGroup(raw) {
  const value = String(raw || "").trim();
  if (value === "\u0414\u0435\u0442\u0430\u043B\u044C" || value === "\u0424\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0430\u043B") return value;
  return "";
}
function normalizeFoundBy(raw) {
  const value = cleanText(raw, 80);
  if (!value) return "";
  const found = CPA_AUDIT_TYPES.find(
    (item) => item.qrrCode.toLowerCase() === value.toLowerCase() || item.label.toLowerCase() === value.toLowerCase() || item.code.toLowerCase() === value.toLowerCase()
  );
  return found ? found.qrrCode : value;
}
function addToCount(map, key, delta = 1) {
  const safeKey = key || "\u2014";
  map[safeKey] = (map[safeKey] || 0) + delta;
}
function rowToRegistry(row, today = localDateIso()) {
  const discoveredAt = String(row.discovered_at || "");
  const status = normalizeStatus(row.status);
  const closedAtRaw = row.closed_at ? String(row.closed_at) : "";
  const closedAt = closedAtRaw ? closedAtRaw.slice(0, 10) : null;
  const daysOpen = status === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" && closedAt ? dayDifference(discoveredAt, closedAt) : dayDifference(discoveredAt, today);
  return {
    id: Number(row.id),
    discoveredAt,
    model: String(row.model || ""),
    vin: String(row.vin || ""),
    foundBy: String(row.found_by || ""),
    description: String(row.description || ""),
    defectClass: classCodeOrEmpty(row.defect_class),
    workshop: String(row.workshop || ""),
    responsible: String(row.responsible || ""),
    status,
    closedAt,
    daysOpen,
    agingBucket: agingBucketForDays(daysOpen),
    categoryGroup: String(row.category_group || ""),
    categoryName: String(row.category_name || ""),
    sourceDocumentId: row.source_document_id ? String(row.source_document_id) : null,
    sourceDefectId: row.source_defect_id ? String(row.source_defect_id) : null,
    reactionDocumentId: row.reaction_document_id ? String(row.reaction_document_id) : null,
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || "")
  };
}
function rowToChecklistSummary(row) {
  return {
    id: String(row.id),
    auditType: String(row.audit_type),
    model: String(row.model),
    name: String(row.name),
    version: Number(row.version) || 1,
    sourceFile: String(row.source_file || ""),
    itemCount: Number(row.item_count) || 0,
    checksum: String(row.checksum || ""),
    active: Number(row.active) === 1,
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || "")
  };
}
function rowToChecklist(row) {
  return {
    ...rowToChecklistSummary(row),
    items: jsonParse(row.items_json, [])
  };
}
function rowToChecklistRun(row) {
  return {
    id: String(row.id),
    checklistId: String(row.checklist_id),
    checklistVersion: Number(row.checklist_version) || 1,
    auditType: String(row.audit_type),
    model: String(row.model || ""),
    vin: String(row.vin || ""),
    auditDate: String(row.audit_date || ""),
    auditor: String(row.auditor || ""),
    status: row.status === "completed" ? "completed" : "draft",
    result: row.result === "OK" || row.result === "NG" ? row.result : "",
    ngCount: Number(row.ng_count) || 0,
    comment: String(row.comment || ""),
    answers: jsonParse(row.answers_json, {}),
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || "")
  };
}
function rowToRunSummary(row) {
  const run = rowToChecklistRun(row);
  return {
    id: run.id,
    checklistId: run.checklistId,
    auditType: run.auditType,
    model: run.model,
    vin: run.vin,
    auditDate: run.auditDate,
    auditor: run.auditor,
    status: run.status,
    result: run.result,
    ngCount: run.ngCount,
    createdAt: run.createdAt,
    updatedAt: run.updatedAt
  };
}
function rowToMailQueue(row) {
  return {
    id: String(row.id),
    kind: String(row.kind),
    to: jsonParse(row.to_json, []),
    cc: jsonParse(row.cc_json, []),
    subject: String(row.subject || ""),
    status: row.status === "sent" || row.status === "failed" || row.status === "blocked" ? row.status : "pending",
    attempts: Number(row.attempts) || 0,
    lastError: String(row.last_error || ""),
    createdAt: String(row.created_at || ""),
    sentAt: row.sent_at ? String(row.sent_at) : null,
    relatedDocumentId: row.related_document_id ? String(row.related_document_id) : null
  };
}
function rowToSpcSpec(row) {
  return {
    id: String(row.id),
    kind: String(row.kind),
    parameter: String(row.parameter),
    label: String(row.label || ""),
    specMin: row.spec_min === null || row.spec_min === void 0 ? null : Number(row.spec_min),
    specMax: row.spec_max === null || row.spec_max === void 0 ? null : Number(row.spec_max),
    target: row.target === null || row.target === void 0 ? null : Number(row.target),
    unit: String(row.unit || ""),
    active: Number(row.active) === 1
  };
}
function rowToControlPlan(row) {
  return {
    id: String(row.id),
    sortOrder: Number(row.sort_order) || 0,
    activity: String(row.activity || ""),
    indicator: String(row.indicator || ""),
    phases: jsonParse(row.phases_json, CONTROL_PLAN[0].phases),
    massFrequency: String(row.mass_frequency || ""),
    active: Number(row.active) === 1,
    updatedAt: String(row.updated_at || "")
  };
}
function validateRunAnswers(checklist, answers) {
  const normalized = {};
  let ngCount = 0;
  let allPending = true;
  for (const item of checklist.items) {
    const source = answers[item.code] || { status: "pending" };
    let status = source.status === "ok" || source.status === "ng" || source.status === "na" || source.status === "pending" ? source.status : "pending";
    const value = cleanText(source.value, 500);
    const comment = cleanText(source.comment, 1e3);
    if (item.min !== null && item.min !== void 0 && value && /^[\d\s.,;+/-]+$/.test(value)) {
      const numbers = value.split(/[\s;]+/).map((part) => Number(part.replace(",", "."))).filter((n) => Number.isFinite(n));
      if (numbers.length > 0) {
        const max = item.max ?? Number.POSITIVE_INFINITY;
        status = numbers.every((n) => n >= Number(item.min) && n <= max) ? "ok" : "ng";
      }
    } else if (item.max !== null && item.max !== void 0 && item.min === null && value && /^[\d\s.,;+/-]+$/.test(value)) {
      const numbers = value.split(/[\s;]+/).map((part) => Number(part.replace(",", "."))).filter((n) => Number.isFinite(n));
      if (numbers.length > 0) {
        status = numbers.every((n) => n <= Number(item.max)) ? "ok" : "ng";
      }
    } else if (value.toLowerCase() === "x" || value.toLowerCase() === "no tools" || value.toLowerCase() === "\u043D\u0435\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430" || value.toLowerCase() === "\u043D\u0435 \u0443\u0441\u0442" || value.toLowerCase() === "\u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E") {
      if (status === "pending") status = "na";
    }
    const answer = { status };
    if (value) answer.value = value;
    if (comment) answer.comment = comment;
    if (source.photo) answer.photo = source.photo;
    normalized[item.code] = answer;
    if (status !== "pending") allPending = false;
    if (status === "ng") ngCount += 1;
  }
  return { answers: normalized, ngCount, allPending };
}
var CpaStore = class {
  constructor(config, seedDir = SEED_DIR) {
    this.db = new SyncMysqlDatabase(config);
    this.seedDir = seedDir;
    this.serviceFilesDir = path.join(path.dirname(seedDir), "service-files");
    this.seedAll();
  }
  close() {
    this.db.close();
  }
  metaGet(key) {
    const row = this.db.prepare("SELECT value FROM agm_cpa_meta WHERE `key` = ?").get(key);
    return row ? String(row.value) : null;
  }
  metaSet(key, value) {
    this.db.prepare(
      `INSERT INTO agm_cpa_meta (\`key\`, value, updated_at) VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE value = VALUES(value), updated_at = VALUES(updated_at)`
    ).run(key, value, nowIso());
  }
  seedAll() {
    this.seedControlPlan();
    this.seedSpecs();
    this.seedRegistry();
    this.seedMeasurements();
    this.seedChecklists();
    this.seedServiceFiles();
  }
  seedServiceFiles() {
    const manifestPath = path.join(this.serviceFilesDir, "manifest.json");
    if (!fs2.existsSync(manifestPath)) return;
    let parsed;
    try {
      parsed = JSON.parse(fs2.readFileSync(manifestPath, "utf8"));
    } catch {
      return;
    }
    const rawFiles = parsed?.files;
    if (!Array.isArray(rawFiles)) return;
    const files = rawFiles.map((entry) => entry).filter(
      (entry) => typeof entry.id === "string" && typeof entry.serviceCode === "string" && typeof entry.serviceTitle === "string" && typeof entry.topFolder === "string" && typeof entry.relativePath === "string" && typeof entry.fileName === "string" && typeof entry.extension === "string" && Number.isFinite(entry.size)
    );
    if (files.length === 0) return;
    const upsert = this.db.prepare(
      `INSERT INTO agm_cpa_service_files
        (id, service_code, service_title, top_folder, relative_path, file_name, extension, size, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         service_code = VALUES(service_code),
         service_title = VALUES(service_title),
         top_folder = VALUES(top_folder),
         relative_path = VALUES(relative_path),
         file_name = VALUES(file_name),
         extension = VALUES(extension),
         size = VALUES(size)`
    );
    const existing = this.db.prepare("SELECT id FROM agm_cpa_service_files").all();
    const ids = new Set(files.map((file) => file.id));
    const removeStale = this.db.prepare("DELETE FROM agm_cpa_service_files WHERE id = ?");
    this.db.exec("BEGIN");
    try {
      for (const file of files) {
        upsert.run(
          file.id,
          file.serviceCode,
          file.serviceTitle,
          file.topFolder,
          file.relativePath,
          file.fileName,
          file.extension,
          Number(file.size) || 0,
          nowIso()
        );
      }
      for (const row of existing) {
        if (!ids.has(row.id)) removeStale.run(row.id);
      }
      this.db.exec("COMMIT");
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
  }
  seedControlPlan() {
    if (this.metaGet("seed.control_plan")) return;
    const existing = this.db.prepare("SELECT COUNT(*) AS c FROM agm_cpa_control_plan").get();
    if ((existing?.c || 0) === 0) {
      const insert = this.db.prepare(
        `INSERT INTO agm_cpa_control_plan
          (id, sort_order, activity, indicator, phases_json, mass_frequency, active, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, 1, ?)`
      );
      this.db.exec("BEGIN");
      try {
        CONTROL_PLAN.forEach((entry, index) => {
          insert.run(
            `cp-${String(index + 1).padStart(2, "0")}`,
            index + 1,
            entry.activity,
            entry.indicator,
            JSON.stringify(entry.phases),
            entry.massFrequency,
            nowIso()
          );
        });
        this.db.exec("COMMIT");
      } catch (err) {
        this.db.exec("ROLLBACK");
        throw err;
      }
    }
    this.metaSet("seed.control_plan", "1");
  }
  seedSpecs() {
    if (this.metaGet("seed.specs")) return;
    const specs = [
      {
        id: "battery-voltage",
        kind: "battery",
        parameter: "voltage",
        label: "\u041D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0435 \u0410\u041A\u0411",
        min: 12.6,
        max: null,
        target: 12.75,
        unit: "\u0412"
      },
      {
        id: "battery-leakage",
        kind: "battery",
        parameter: "leakage",
        label: "\u0422\u043E\u043A \u0443\u0442\u0435\u0447\u043A\u0438 \u0410\u041A\u0411",
        min: null,
        max: 20,
        target: null,
        unit: "\u043C\u0410"
      },
      ...["FL", "FR", "RL", "RR"].map((position) => ({
        id: `velocity-${position.toLowerCase()}`,
        kind: "velocity",
        parameter: position,
        label: `Velocity \xB7 \u0434\u0432\u0435\u0440\u044C ${position}`,
        min: 0.8,
        max: 1.35,
        target: null,
        unit: "\u043C/\u0441"
      }))
    ];
    const insert = this.db.prepare(
      `INSERT INTO agm_cpa_specs
        (id, kind, parameter, label, spec_min, spec_max, target, unit, active, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
       ON DUPLICATE KEY UPDATE id = id`
    );
    for (const spec of specs) {
      insert.run(
        spec.id,
        spec.kind,
        spec.parameter,
        spec.label,
        spec.min,
        spec.max,
        spec.target,
        spec.unit,
        nowIso()
      );
    }
    this.metaSet("seed.specs", "1");
  }
  seedRegistry() {
    if (this.metaGet("seed.qrr_registry")) return;
    const file = path.join(this.seedDir, "qrr_registry.json");
    if (!fs2.existsSync(file)) {
      this.metaSet("seed.qrr_registry", "missing");
      return;
    }
    const rows = jsonParse(fs2.readFileSync(file, "utf8"), []);
    if (rows.length === 0) {
      this.metaSet("seed.qrr_registry", "empty");
      return;
    }
    const insert = this.db.prepare(
      `INSERT INTO agm_cpa_registry
        (discovered_at, model, vin, found_by, description, defect_class, workshop,
         responsible, status, closed_at, category_group, category_name, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    this.db.exec("BEGIN");
    try {
      const now = nowIso();
      for (const row of rows) {
        const description = cleanText(row.description, 1e3);
        const category = classifyRegistryDescription(description);
        const status = normalizeStatus(row.status);
        const closedAt = status === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" ? normalizeDate(row.closedAt) || null : null;
        insert.run(
          normalizeDate(row.discoveredAt),
          cleanText(row.model, 32),
          cleanText(row.vin, 64),
          normalizeFoundBy(row.foundBy),
          description,
          classCodeOrEmpty(row.defectClass),
          cleanText(row.workshop, 64).toLowerCase(),
          cleanText(row.responsible, 120),
          status,
          closedAt,
          category.categoryGroup,
          category.categoryName,
          now,
          now
        );
      }
      this.db.exec("COMMIT");
      this.metaSet("seed.qrr_registry", String(rows.length));
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
  }
  seedMeasurements() {
    if (this.metaGet("seed.es_measurements")) return;
    const files = ["es_battery.json", "es_velocity.json"];
    let total = 0;
    for (const fileName of files) {
      const file = path.join(this.seedDir, fileName);
      if (!fs2.existsSync(file)) continue;
      const rows = jsonParse(fs2.readFileSync(file, "utf8"), []);
      total += this.insertMeasurements(rows, fileName);
    }
    this.metaSet("seed.es_measurements", String(total));
  }
  seedChecklists() {
    if (this.metaGet("seed.checklists")) return;
    if (!fs2.existsSync(SEED_CHECKLISTS_DIR)) {
      this.metaSet("seed.checklists", "missing");
      return;
    }
    const files = fs2.readdirSync(SEED_CHECKLISTS_DIR).filter((name) => name.toLowerCase().endsWith(".json"));
    let imported = 0;
    for (const file of files) {
      const parsed = jsonParse(fs2.readFileSync(path.join(SEED_CHECKLISTS_DIR, file), "utf8"), []);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of list) {
        if (!item?.auditType || !item.model || !Array.isArray(item.items)) continue;
        const exists = this.db.prepare(
          `SELECT id FROM agm_cpa_checklists
             WHERE audit_type = ? AND model = ? AND active = 1`
        ).get(item.auditType, item.model);
        if (exists) continue;
        this.importChecklist({
          auditType: item.auditType,
          model: item.model,
          name: item.name || `${item.auditType} \xB7 ${item.model}`,
          sourceFile: item.sourceFile || file,
          items: item.items
        });
        imported += 1;
      }
    }
    this.metaSet("seed.checklists", String(imported));
  }
  getMeta() {
    const auditTypes = CPA_AUDIT_TYPES.map((item) => ({
      code: item.code,
      label: item.label,
      qrrCode: item.qrrCode,
      kind: item.kind,
      ...item.reportType ? { reportType: item.reportType } : {},
      ...item.planActivity ? { planActivity: item.planActivity } : {},
      active: item.active
    }));
    const registryFoundBy = this.db.prepare("SELECT DISTINCT found_by AS value FROM agm_cpa_registry WHERE found_by <> ''").all().map((row) => String(row.value));
    const registryWorkshops = this.db.prepare("SELECT DISTINCT workshop AS value FROM agm_cpa_registry WHERE workshop <> ''").all().map((row) => String(row.value));
    const qrrAuditTypes = Array.from(/* @__PURE__ */ new Set([...QRR_REFERENCE.auditTypes, ...registryFoundBy])).sort(
      (a, b) => a.localeCompare(b, "ru")
    );
    const qrrWorkshops = Array.from(
      /* @__PURE__ */ new Set([...QRR_REFERENCE.workshops, ...registryWorkshops])
    ).sort((a, b) => a.localeCompare(b, "ru"));
    return {
      auditTypes,
      models: [...CPA_MODELS],
      qrrWorkshops,
      qrrSections: [...QRR_REFERENCE.sections],
      qrrClasses: [...QRR_DEFECT_CLASSES],
      qrrAuditTypes,
      categoryGroups: [...DEFECT_CATEGORY_GROUPS],
      categoryPresets: DEFECT_CATEGORY_PRESETS,
      checklistModels: [...CHECKLIST_MODELS],
      checklistTypes: [...CHECKLIST_AUDIT_TYPES]
    };
  }
  listControlPlan() {
    const rows = this.db.prepare("SELECT * FROM agm_cpa_control_plan ORDER BY sort_order ASC").all();
    return rows.map(rowToControlPlan);
  }
  updateControlPlan(entries) {
    const update = this.db.prepare(
      `UPDATE agm_cpa_control_plan
       SET activity = ?, indicator = ?, phases_json = ?, mass_frequency = ?, active = ?, updated_at = ?
       WHERE id = ?`
    );
    this.db.exec("BEGIN");
    try {
      for (const entry of entries) {
        if (!entry?.id) continue;
        const current = this.db.prepare("SELECT * FROM agm_cpa_control_plan WHERE id = ?").get(entry.id);
        if (!current) continue;
        const phases = entry.phases || jsonParse(current.phases_json, CONTROL_PLAN[0].phases);
        update.run(
          cleanText(entry.activity ?? current.activity, 200),
          cleanText(entry.indicator ?? current.indicator, 120),
          JSON.stringify(phases),
          cleanText(entry.massFrequency ?? current.mass_frequency, 300),
          entry.active === false ? 0 : 1,
          nowIso(),
          entry.id
        );
      }
      this.db.exec("COMMIT");
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
    return this.listControlPlan();
  }
  /**
   * Факт по строкам контрольного плана: количество уникальных VIN, внесённых
   * в соответствующие сервисы. Учитываются только новые записи приложения
   * (черновики включительно); исторические импортированные замеры ES не входят.
   */
  getControlPlanFacts() {
    const rows = this.listControlPlan();
    const reportVins = /* @__PURE__ */ new Map();
    const checklistVins = /* @__PURE__ */ new Map();
    const serviceRecordVins = /* @__PURE__ */ new Map();
    const manualMeasurementVins = /* @__PURE__ */ new Map();
    const pushVin = (target, key, value) => {
      const vin = String(value ?? "").trim();
      if (!vin) return;
      const bucket = target.get(key);
      if (bucket) bucket.push(vin);
      else target.set(key, [vin]);
    };
    const reportRows = this.db.prepare(
      `SELECT audit_type, vin FROM agm_cpa_documents
         WHERE doc_type = 'report' AND TRIM(COALESCE(vin, '')) <> ''`
    ).all();
    for (const row of reportRows) {
      pushVin(reportVins, String(row.audit_type || ""), row.vin);
    }
    const checklistRows = this.db.prepare(
      `SELECT audit_type, vin FROM agm_cpa_checklist_runs
         WHERE TRIM(COALESCE(vin, '')) <> ''`
    ).all();
    for (const row of checklistRows) {
      pushVin(checklistVins, String(row.audit_type || ""), row.vin);
    }
    const recordRows = this.db.prepare(
      `SELECT service_code, form_code, vin FROM agm_cpa_service_records
         WHERE TRIM(COALESCE(vin, '')) <> ''`
    ).all();
    for (const row of recordRows) {
      pushVin(
        serviceRecordVins,
        `${String(row.service_code || "")}:${String(row.form_code || "")}`,
        row.vin
      );
    }
    const manualRows = this.db.prepare(
      `SELECT kind, vin FROM agm_cpa_measurements
         WHERE source_file = 'manual' AND TRIM(COALESCE(vin, '')) <> ''`
    ).all();
    for (const row of manualRows) {
      pushVin(manualMeasurementVins, String(row.kind || ""), row.vin);
    }
    const reports = (...types) => types.flatMap((type) => reportVins.get(type) || []);
    const checklists = (...types) => types.flatMap((type) => checklistVins.get(type) || []);
    const records = (...keys) => keys.flatMap((key) => serviceRecordVins.get(key) || []);
    const measurements = (...kinds) => kinds.flatMap((kind) => manualMeasurementVins.get(kind) || []);
    const esVins = () => [
      ...records("es:gap_flushness"),
      ...measurements("battery", "velocity")
    ];
    const fullCpaVins = () => [
      ...reports("Full CPA"),
      ...records("full_cpa:repair_after_cpa")
    ];
    const byRowId = {
      "cp-01": { sources: ["BIP Audit \xB7 \u043E\u0442\u0447\u0451\u0442\u044B"], vins: reports("BIP Audit") },
      "cp-02": {
        sources: ["Airflow \xB7 \u043E\u0442\u0447\u0451\u0442\u044B"],
        vins: records("airflow:airflow_report")
      },
      "cp-03": { sources: ["Torque \xB7 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u044B"], vins: checklists("torque") },
      "cp-04": { sources: ["Static CPA \xB7 \u043E\u0442\u0447\u0451\u0442\u044B"], vins: reports("Static CPA") },
      "cp-05": {
        sources: ["30 \u043A\u0440\u0443\u0433\u043E\u0432 \xB7 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B / \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u044B"],
        vins: [...records("laps_30:laps30_result"), ...checklists("laps_30")]
      },
      "cp-06": {
        sources: ["WA \xB7 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B", "Dynamic CPA \xB7 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u044B"],
        vins: [...records("wa:wa_result"), ...checklists("dynamic_cpa")]
      },
      "cp-07": {
        sources: ["Dynamic CPA \xB7 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u044B"],
        vins: checklists("dynamic_cpa")
      },
      "cp-08": { sources: ["Pipeline \xB7 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u044B"], vins: checklists("pipeline") },
      "cp-09": {
        sources: ["ES \xB7 Battery", "ES \xB7 Velocity", "ES \xB7 Gap&Flushness"],
        vins: esVins()
      },
      "cp-10": {
        sources: ["ES \xB7 Battery", "ES \xB7 Velocity", "ES \xB7 Gap&Flushness"],
        vins: esVins()
      },
      "cp-11": {
        sources: ["Full CPA \xB7 \u043E\u0442\u0447\u0451\u0442\u044B", "Full CPA \xB7 \u0440\u0435\u043C\u043E\u043D\u0442"],
        vins: fullCpaVins()
      },
      "cp-12": {
        sources: ["EU-marking \xB7 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u044B"],
        vins: checklists("eu_marking")
      },
      "cp-13": {
        sources: ["Full CPA \xB7 \u043E\u0442\u0447\u0451\u0442\u044B", "Full CPA \xB7 \u0440\u0435\u043C\u043E\u043D\u0442"],
        vins: fullCpaVins()
      }
    };
    return rows.map((row) => {
      const definition = byRowId[row.id];
      return {
        rowId: row.id,
        count: countUniqueFactVins(definition?.vins || []),
        sources: definition?.sources || []
      };
    });
  }
  listSpecs() {
    const rows = this.db.prepare("SELECT * FROM agm_cpa_specs ORDER BY kind, parameter").all();
    return rows.map(rowToSpcSpec);
  }
  updateSpec(id, patch) {
    const current = this.db.prepare("SELECT * FROM agm_cpa_specs WHERE id = ?").get(id);
    if (!current) return null;
    const next = {
      spec_min: patch.specMin === void 0 ? current.spec_min : patch.specMin,
      spec_max: patch.specMax === void 0 ? current.spec_max : patch.specMax,
      target: patch.target === void 0 ? current.target : patch.target
    };
    this.db.prepare(
      `UPDATE agm_cpa_specs
         SET spec_min = ?, spec_max = ?, target = ?, updated_at = ?
         WHERE id = ?`
    ).run(next.spec_min, next.spec_max, next.target, nowIso(), id);
    const updated = this.db.prepare("SELECT * FROM agm_cpa_specs WHERE id = ?").get(id);
    return rowToSpcSpec(updated);
  }
  buildRegistryWhere(filters = {}) {
    const conditions = [];
    const params = [];
    if (filters.from) {
      conditions.push("discovered_at >= ?");
      params.push(normalizeDate(filters.from));
    }
    if (filters.to) {
      conditions.push("discovered_at <= ?");
      params.push(normalizeDate(filters.to));
    }
    if (filters.model) {
      conditions.push("model = ?");
      params.push(filters.model);
    }
    if (filters.vin) {
      conditions.push("vin LIKE ?");
      params.push(`%${filters.vin.trim()}%`);
    }
    if (filters.workshop) {
      conditions.push("workshop = ?");
      params.push(filters.workshop.trim().toLowerCase());
    }
    if (filters.foundBy) {
      conditions.push("found_by = ?");
      params.push(filters.foundBy.trim());
    }
    if (filters.defectClass) {
      const normalized = classCodeOrEmpty(filters.defectClass) || filters.defectClass;
      conditions.push("defect_class = ?");
      params.push(normalized);
    }
    if (filters.status) {
      const raw = filters.status.trim();
      const wanted = raw === "open" || raw === "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435" || raw === "\u0432 \u0440\u0430\u0431\u043E\u0442\u0435" ? "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435" : raw === "closed" || raw === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" || raw === "\u0437\u0430\u043A\u0440\u044B\u0442\u043E" ? "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" : "";
      if (wanted) {
        conditions.push("status = ?");
        params.push(wanted);
      }
    }
    if (filters.categoryGroup) {
      conditions.push("category_group = ?");
      params.push(filters.categoryGroup);
    }
    if (filters.category) {
      conditions.push("category_name = ?");
      params.push(filters.category);
    }
    if (filters.responsible) {
      conditions.push("responsible LIKE ?");
      params.push(`%${filters.responsible.trim()}%`);
    }
    if (filters.q) {
      const q = `%${filters.q.trim().toLowerCase()}%`;
      conditions.push(
        "(LOWER(description) LIKE ? OR LOWER(vin) LIKE ? OR LOWER(responsible) LIKE ? OR LOWER(model) LIKE ? OR LOWER(found_by) LIKE ?)"
      );
      params.push(q, q, q, q, q);
    }
    return {
      where: conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "",
      params
    };
  }
  queryRegistryRows(filters = {}) {
    const { where, params } = this.buildRegistryWhere(filters);
    const rows = this.db.prepare(`SELECT * FROM agm_cpa_registry ${where} ORDER BY discovered_at DESC, id DESC`).all(...params);
    const today = localDateIso();
    return rows.map((row) => rowToRegistry(row, today));
  }
  listRegistry(filters = {}) {
    const all = this.queryRegistryRows(filters);
    const limit = Math.min(1e3, Math.max(1, Number(filters.limit) || 100));
    const offset = Math.max(0, Number(filters.offset) || 0);
    return {
      items: all.slice(offset, offset + limit),
      total: all.length,
      limit,
      offset
    };
  }
  listRegistryAll(filters = {}) {
    return this.queryRegistryRows(filters);
  }
  getRegistryRow(id) {
    const row = this.db.prepare("SELECT * FROM agm_cpa_registry WHERE id = ?").get(id);
    return row ? rowToRegistry(row) : null;
  }
  findRegistryBySource(documentId, defectId) {
    const row = this.db.prepare(
      `SELECT * FROM agm_cpa_registry
         WHERE source_document_id = ? AND source_defect_id = ?`
    ).get(documentId, defectId);
    return row ? rowToRegistry(row) : null;
  }
  createRegistryRow(input) {
    const now = nowIso();
    const category = input.categoryGroup && input.categoryName ? { categoryGroup: input.categoryGroup, categoryName: input.categoryName } : classifyRegistryDescription(input.description);
    const status = normalizeStatus(input.status);
    const result = this.db.prepare(
      `INSERT INTO agm_cpa_registry
          (discovered_at, model, vin, found_by, description, defect_class, workshop,
           responsible, status, closed_at, category_group, category_name,
           source_document_id, source_defect_id, reaction_document_id, photo_json,
           created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      normalizeDate(input.discoveredAt),
      cleanText(input.model, 32),
      cleanText(input.vin, 64),
      normalizeFoundBy(input.foundBy),
      cleanText(input.description, 1e3),
      classCodeOrEmpty(input.defectClass),
      cleanText(input.workshop, 64).toLowerCase(),
      cleanText(input.responsible, 120),
      status,
      status === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" ? normalizeDate(input.closedAt) || localDateIso() : null,
      category.categoryGroup,
      category.categoryName,
      input.sourceDocumentId || null,
      input.sourceDefectId || null,
      input.reactionDocumentId || null,
      input.photo ? JSON.stringify(input.photo) : null,
      now,
      now
    );
    return this.getRegistryRow(Number(result.lastInsertRowid));
  }
  updateRegistryRow(id, patch) {
    const current = this.db.prepare("SELECT * FROM agm_cpa_registry WHERE id = ?").get(id);
    if (!current) return null;
    const status = patch.status !== void 0 ? normalizeStatus(patch.status) : normalizeStatus(current.status);
    let closedAt = patch.closedAt !== void 0 ? patch.closedAt ? normalizeDate(patch.closedAt) : null : current.closed_at ? String(current.closed_at) : null;
    if (status === "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435") closedAt = null;
    if (status === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" && !closedAt) closedAt = localDateIso();
    const nextDescription = patch.description !== void 0 ? cleanText(patch.description, 1e3) : String(current.description || "");
    let categoryGroup = patch.categoryGroup !== void 0 ? normalizeCategoryGroup(patch.categoryGroup) : String(current.category_group || "");
    let categoryName = patch.categoryName !== void 0 ? cleanText(patch.categoryName, 160) : String(current.category_name || "");
    if (patch.description !== void 0 && patch.categoryGroup === void 0 && patch.categoryName === void 0) {
      const auto = classifyRegistryDescription(nextDescription);
      categoryGroup = auto.categoryGroup;
      categoryName = auto.categoryName;
    }
    this.db.prepare(
      `UPDATE agm_cpa_registry SET
           discovered_at = ?, model = ?, vin = ?, found_by = ?, description = ?,
           defect_class = ?, workshop = ?, responsible = ?, status = ?, closed_at = ?,
           category_group = ?, category_name = ?, updated_at = ?
         WHERE id = ?`
    ).run(
      patch.discoveredAt !== void 0 ? normalizeDate(patch.discoveredAt) : String(current.discovered_at || ""),
      patch.model !== void 0 ? cleanText(patch.model, 32) : String(current.model || ""),
      patch.vin !== void 0 ? cleanText(patch.vin, 64) : String(current.vin || ""),
      patch.foundBy !== void 0 ? normalizeFoundBy(patch.foundBy) : String(current.found_by || ""),
      nextDescription,
      patch.defectClass !== void 0 ? classCodeOrEmpty(patch.defectClass) : String(current.defect_class || ""),
      patch.workshop !== void 0 ? cleanText(patch.workshop, 64).toLowerCase() : String(current.workshop || ""),
      patch.responsible !== void 0 ? cleanText(patch.responsible, 120) : String(current.responsible || ""),
      status,
      closedAt,
      categoryGroup,
      categoryName,
      nowIso(),
      id
    );
    return this.getRegistryRow(id);
  }
  attachReactionToRegistry(id, reactionDocumentId) {
    this.db.prepare("UPDATE agm_cpa_registry SET reaction_document_id = ?, updated_at = ? WHERE id = ?").run(reactionDocumentId, nowIso(), id);
  }
  claimReportFinalization(reportId) {
    const result = this.db.prepare(
      `INSERT IGNORE INTO agm_cpa_report_finalizations (report_id, finalized_at, reaction_count)
         VALUES (?, ?, 0)`
    ).run(reportId, nowIso());
    return Number(result.changes) > 0;
  }
  releaseReportFinalization(reportId) {
    this.db.prepare("DELETE FROM agm_cpa_report_finalizations WHERE report_id = ?").run(reportId);
  }
  isReportFinalized(reportId) {
    return Boolean(
      this.db.prepare("SELECT 1 AS x FROM agm_cpa_report_finalizations WHERE report_id = ?").get(reportId)
    );
  }
  incrementFinalizationReactionCount(reportId, count) {
    this.db.prepare("UPDATE agm_cpa_report_finalizations SET reaction_count = reaction_count + ? WHERE report_id = ?").run(count, reportId);
  }
  getAutoReaction(documentId, defectId) {
    const row = this.db.prepare(
      `SELECT reaction_document_id FROM agm_cpa_auto_reactions
         WHERE source_document_id = ? AND source_defect_id = ?`
    ).get(documentId, defectId);
    return row ? String(row.reaction_document_id) : null;
  }
  saveAutoReaction(documentId, defectId, reactionDocumentId, registryId, mailQueueId) {
    this.db.prepare(
      `INSERT IGNORE INTO agm_cpa_auto_reactions
          (source_document_id, source_defect_id, reaction_document_id, registry_id, mail_queue_id, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
    ).run(documentId, defectId, reactionDocumentId, registryId, mailQueueId, nowIso());
  }
  listChecklistSummaries(filter) {
    const conditions = [];
    const params = [];
    if (filter?.auditType) {
      conditions.push("audit_type = ?");
      params.push(filter.auditType);
    }
    if (!filter?.includeInactive) conditions.push("active = 1");
    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = this.db.prepare(`SELECT * FROM agm_cpa_checklists ${where} ORDER BY audit_type, model, version DESC`).all(...params);
    return rows.map(rowToChecklistSummary);
  }
  getChecklist(id) {
    const row = this.db.prepare("SELECT * FROM agm_cpa_checklists WHERE id = ?").get(id);
    return row ? rowToChecklist(row) : null;
  }
  getActiveChecklist(auditType, model) {
    const row = this.db.prepare(
      `SELECT * FROM agm_cpa_checklists
         WHERE audit_type = ? AND active = 1 AND (model = ? OR model = 'All')
         ORDER BY CASE WHEN model = ? THEN 0 ELSE 1 END
         LIMIT 1`
    ).get(auditType, model, model);
    return row ? rowToChecklist(row) : null;
  }
  importChecklist(input) {
    const items = input.items.map((item) => ({
      ...item,
      code: cleanText(item.code, 64) || crypto3.randomUUID().slice(0, 8)
    }));
    if (items.length === 0) throw new Error("\u0427\u0435\u043A-\u043B\u0438\u0441\u0442 \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0443\u043D\u043A\u0442\u0430");
    const checksum = crypto3.createHash("sha256").update(JSON.stringify(items)).digest("hex");
    const nextVersion = (Number(
      this.db.prepare(
        "SELECT MAX(version) AS v FROM agm_cpa_checklists WHERE audit_type = ? AND model = ?"
      ).get(input.auditType, input.model)?.v || 0
    ) || 0) + 1;
    const id = `cl-${input.auditType}-${input.model}-${Date.now().toString(36)}-${crypto3.randomBytes(3).toString("hex")}`;
    const now = nowIso();
    this.db.exec("BEGIN");
    try {
      this.db.prepare("UPDATE agm_cpa_checklists SET active = 0, updated_at = ? WHERE audit_type = ? AND model = ? AND active = 1").run(now, input.auditType, input.model);
      this.db.prepare(
        `INSERT INTO agm_cpa_checklists
            (id, audit_type, model, name, version, source_file, items_json, item_count,
             checksum, active, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
      ).run(
        id,
        input.auditType,
        input.model,
        cleanText(input.name, 255),
        nextVersion,
        cleanText(input.sourceFile, 255),
        JSON.stringify(items),
        items.length,
        checksum,
        now,
        now
      );
      this.db.exec("COMMIT");
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
    return this.getChecklist(id);
  }
  listChecklistRuns(filters = {}) {
    const conditions = [];
    const params = [];
    if (filters.auditType) {
      conditions.push("audit_type = ?");
      params.push(filters.auditType);
    }
    if (filters.model) {
      conditions.push("model = ?");
      params.push(filters.model);
    }
    if (filters.status === "draft" || filters.status === "completed") {
      conditions.push("status = ?");
      params.push(filters.status);
    }
    if (filters.from) {
      conditions.push("audit_date >= ?");
      params.push(normalizeDate(filters.from));
    }
    if (filters.to) {
      conditions.push("audit_date <= ?");
      params.push(normalizeDate(filters.to));
    }
    if (filters.q) {
      const q = `%${filters.q.trim().toLowerCase()}%`;
      conditions.push("(LOWER(vin) LIKE ? OR LOWER(auditor) LIKE ? OR LOWER(model) LIKE ?)");
      params.push(q, q, q);
    }
    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const limit = Math.min(500, Math.max(1, Number(filters.limit) || 100));
    const rows = this.db.prepare(
      `SELECT * FROM agm_cpa_checklist_runs ${where}
         ORDER BY audit_date DESC, updated_at DESC LIMIT ${limit}`
    ).all(...params);
    return rows.map(rowToRunSummary);
  }
  getChecklistRun(id) {
    const row = this.db.prepare("SELECT * FROM agm_cpa_checklist_runs WHERE id = ?").get(id);
    if (!row) return null;
    const run = rowToChecklistRun(row);
    return { run, checklist: this.getChecklist(run.checklistId) };
  }
  upsertChecklistRun(input) {
    const checklist = this.getChecklist(input.checklistId);
    if (!checklist) throw new Error("\u0427\u0435\u043A-\u043B\u0438\u0441\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
    if (checklist.model !== "All" && checklist.model !== input.model) {
      throw new Error("\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C\u0443 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0443");
    }
    const existing = input.id ? this.db.prepare("SELECT * FROM agm_cpa_checklist_runs WHERE id = ?").get(input.id) : void 0;
    const id = input.id || `cr-${Date.now().toString(36)}-${crypto3.randomBytes(4).toString("hex")}`;
    const validated = validateRunAnswers(checklist, input.answers || {});
    const status = input.status === "completed" ? "completed" : "draft";
    if (status === "completed" && Object.values(validated.answers).some((answer) => answer.status === "pending")) {
      throw new Error("\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u0443\u043D\u043A\u0442\u044B \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0430 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u0435\u043C");
    }
    if (status === "completed") {
      for (const item of checklist.items) {
        const answer = validated.answers[item.code];
        const requiresMeasurement = item.min !== null && item.min !== void 0 || item.max !== null && item.max !== void 0;
        if (requiresMeasurement && answer && (answer.status === "ok" || answer.status === "ng") && !/\d/.test(answer.value || "")) {
          throw new Error(
            `\u041F\u0443\u043D\u043A\u0442 ${item.code}: \u0443\u043A\u0430\u0436\u0438\u0442\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \xAB\u041D/\u0414\xBB \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u0435\u043C`
          );
        }
      }
    }
    const result = status === "completed" ? validated.ngCount > 0 ? "NG" : validated.allPending ? "" : "OK" : "";
    const now = nowIso();
    if (existing) {
      this.db.prepare(
        `UPDATE agm_cpa_checklist_runs SET
             model = ?, vin = ?, audit_date = ?, auditor = ?, status = ?, result = ?,
             ng_count = ?, comment = ?, answers_json = ?, updated_at = ?
           WHERE id = ?`
      ).run(
        cleanText(input.model, 32),
        cleanText(input.vin, 64),
        normalizeDate(input.auditDate),
        cleanText(input.auditor, 120),
        status,
        result,
        validated.ngCount,
        cleanText(input.comment, 1e3),
        JSON.stringify(validated.answers),
        now,
        id
      );
    } else {
      this.db.prepare(
        `INSERT INTO agm_cpa_checklist_runs
            (id, checklist_id, checklist_version, audit_type, model, vin, audit_date, auditor,
             status, result, ng_count, comment, answers_json, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        id,
        checklist.id,
        checklist.version,
        checklist.auditType,
        cleanText(input.model, 32),
        cleanText(input.vin, 64),
        normalizeDate(input.auditDate),
        cleanText(input.auditor, 120),
        status,
        result,
        validated.ngCount,
        cleanText(input.comment, 1e3),
        JSON.stringify(validated.answers),
        now,
        now
      );
    }
    const saved = this.db.prepare("SELECT * FROM agm_cpa_checklist_runs WHERE id = ?").get(id);
    return rowToChecklistRun(saved);
  }
  deleteChecklistRun(id) {
    const result = this.db.prepare("DELETE FROM agm_cpa_checklist_runs WHERE id = ?").run(id);
    return Number(result.changes) > 0;
  }
  insertMeasurements(rows, sourceFile = "") {
    if (rows.length === 0) return 0;
    const insert = this.db.prepare(
      `INSERT IGNORE INTO agm_cpa_measurements
        (kind, parameter, audit_date, model, vin, auditor, value, unit, note, source_file, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    const now = nowIso();
    let inserted = 0;
    this.db.exec("BEGIN");
    try {
      for (const row of rows) {
        if (!Number.isFinite(Number(row.value)) || !row.kind || !row.parameter || !row.vin) continue;
        const result = insert.run(
          row.kind,
          row.parameter,
          normalizeDate(row.auditDate),
          cleanText(row.model, 32),
          cleanText(row.vin, 64),
          cleanText(row.auditor, 120),
          Number(row.value),
          cleanText(row.unit, 24),
          cleanText(row.note, 500),
          cleanText(row.sourceFile || sourceFile, 255),
          now
        );
        inserted += Number(result.changes);
      }
      this.db.exec("COMMIT");
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
    return inserted;
  }
  listMeasurementRows(kind, model, from, to) {
    const conditions = ["kind = ?"];
    const params = [kind];
    if (model) {
      conditions.push("model = ?");
      params.push(model);
    }
    if (from) {
      conditions.push("audit_date >= ?");
      params.push(normalizeDate(from));
    }
    if (to) {
      conditions.push("audit_date <= ?");
      params.push(normalizeDate(to));
    }
    const rows = this.db.prepare(
      `SELECT * FROM agm_cpa_measurements
         WHERE ${conditions.join(" AND ")}
         ORDER BY audit_date DESC, id DESC
         LIMIT 2000`
    ).all(...params);
    return rows.map((row) => ({
      id: Number(row.id),
      kind: String(row.kind || ""),
      parameter: String(row.parameter || ""),
      auditDate: String(row.audit_date || ""),
      model: String(row.model || ""),
      vin: String(row.vin || ""),
      auditor: String(row.auditor || ""),
      value: Number(row.value) || 0,
      unit: String(row.unit || ""),
      note: String(row.note || ""),
      sourceFile: String(row.source_file || ""),
      createdAt: String(row.created_at || "")
    }));
  }
  getSpc(kind, model, from, to) {
    const conditions = [];
    const params = [];
    if (kind) {
      conditions.push("kind = ?");
      params.push(kind);
    }
    if (model) {
      conditions.push("model = ?");
      params.push(model);
    }
    if (from) {
      conditions.push("audit_date >= ?");
      params.push(normalizeDate(from));
    }
    if (to) {
      conditions.push("audit_date <= ?");
      params.push(normalizeDate(to));
    }
    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = this.db.prepare(
      `SELECT * FROM agm_cpa_measurements ${where}
         ORDER BY kind, parameter, model, audit_date ASC, id ASC`
    ).all(...params);
    const specs = new Map(this.listSpecs().filter((spec) => spec.active).map((spec) => [`${spec.kind}:${spec.parameter}`, spec]));
    const groups = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const rKind = String(row.kind);
      const parameter = String(row.parameter);
      const rModel = String(row.model || "");
      const spec = specs.get(`${rKind}:${parameter}`);
      const value = Number(row.value);
      if (!Number.isFinite(value)) continue;
      const inSpec = spec && ((spec.specMin === null || value >= spec.specMin) && (spec.specMax === null || value <= spec.specMax));
      const key = `${rKind}:${parameter}:${rModel}`;
      if (!groups.has(key)) groups.set(key, { kind: rKind, parameter, model: rModel, points: [] });
      groups.get(key).points.push({
        date: String(row.audit_date || ""),
        vin: String(row.vin || ""),
        model: rModel,
        value,
        inSpec: inSpec !== false,
        outOfControl: false
      });
    }
    const charts = [...groups.entries()].map(([key, group]) => {
      const spec = specs.get(`${group.kind}:${group.parameter}`);
      const values = group.points.map((point) => point.value);
      const n = values.length;
      const mean = n > 0 ? values.reduce((sum, value) => sum + value, 0) / n : 0;
      const variance = n > 1 ? values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (n - 1) : 0;
      const sigma = variance > 0 ? Math.sqrt(variance) : 0;
      const ucl = sigma > 0 ? mean + 3 * sigma : null;
      const lcl = sigma > 0 ? mean - 3 * sigma : null;
      const points = group.points.map((point) => ({
        ...point,
        outOfControl: ucl !== null && point.value > ucl || lcl !== null && point.value < lcl
      }));
      const lower = spec?.specMin ?? null;
      const upper = spec?.specMax ?? null;
      let cp = null;
      let cpk = null;
      if (sigma > 0) {
        if (lower !== null && upper !== null) {
          cp = (upper - lower) / (6 * sigma);
          cpk = Math.min((upper - mean) / (3 * sigma), (mean - lower) / (3 * sigma));
        } else if (lower !== null) {
          cpk = (mean - lower) / (3 * sigma);
        } else if (upper !== null) {
          cpk = (upper - mean) / (3 * sigma);
        }
      }
      return {
        key,
        kind: group.kind,
        parameter: group.parameter,
        label: spec?.label || `${group.kind} \xB7 ${group.parameter}`,
        unit: spec?.unit || "",
        model: group.model,
        specMin: lower,
        specMax: upper,
        target: spec?.target ?? null,
        mean,
        sigma,
        ucl,
        lcl,
        cp,
        cpk,
        outOfSpec: points.filter((point) => !point.inSpec).length,
        outOfControl: points.filter((point) => point.outOfControl).length,
        points
      };
    });
    return {
      generatedAt: nowIso(),
      charts,
      totalPoints: charts.reduce((sum, chart) => sum + chart.points.length, 0)
    };
  }
  queueMail(input) {
    const id = `mail-${Date.now().toString(36)}-${crypto3.randomBytes(4).toString("hex")}`;
    const now = nowIso();
    this.db.prepare(
      `INSERT INTO agm_cpa_mail_queue
          (id, kind, to_json, cc_json, subject, html, text, attachments_json,
           status, attempts, last_error, created_at, updated_at, related_document_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)`
    ).run(
      id,
      input.kind,
      JSON.stringify(input.to || []),
      JSON.stringify(input.cc || []),
      cleanText(input.subject, 300),
      input.html || "",
      input.text || "",
      JSON.stringify(input.attachments || []),
      input.status || "pending",
      cleanText(input.lastError, 1e3),
      now,
      now,
      input.relatedDocumentId || null
    );
    return id;
  }
  listMailQueue(limit = 100) {
    const rows = this.db.prepare("SELECT * FROM agm_cpa_mail_queue ORDER BY created_at DESC LIMIT ?").all(Math.min(500, Math.max(1, limit)));
    return rows.map(rowToMailQueue);
  }
  getMailPayload(id) {
    const row = this.db.prepare("SELECT * FROM agm_cpa_mail_queue WHERE id = ?").get(id);
    if (!row) return null;
    return {
      item: rowToMailQueue(row),
      html: String(row.html || ""),
      text: String(row.text || ""),
      attachments: jsonParse(row.attachments_json, [])
    };
  }
  listPendingMail(limit = 20) {
    const rows = this.db.prepare(
      `SELECT * FROM agm_cpa_mail_queue
         WHERE status = 'pending' AND attempts < 5
         ORDER BY created_at ASC LIMIT ?`
    ).all(Math.min(100, Math.max(1, limit)));
    return rows.map((row) => ({
      item: rowToMailQueue(row),
      html: String(row.html || ""),
      text: String(row.text || ""),
      attachments: jsonParse(row.attachments_json, [])
    }));
  }
  markMailSent(id) {
    const now = nowIso();
    this.db.prepare(
      `UPDATE agm_cpa_mail_queue
         SET status = 'sent', attempts = attempts + 1, sent_at = ?, updated_at = ?, last_error = ''
         WHERE id = ?`
    ).run(now, now, id);
  }
  markMailFailed(id, error2, attempts) {
    const nextStatus = attempts >= 5 ? "failed" : "pending";
    this.db.prepare(
      `UPDATE agm_cpa_mail_queue
         SET status = ?, attempts = ?, last_error = ?, updated_at = ? WHERE id = ?`
    ).run(nextStatus, attempts, cleanText(error2, 1e3), nowIso(), id);
  }
  blockMail(id, error2) {
    this.db.prepare(
      `UPDATE agm_cpa_mail_queue
         SET status = 'blocked', last_error = ?, updated_at = ? WHERE id = ?`
    ).run(cleanText(error2, 1e3), nowIso(), id);
  }
  resetMail(id) {
    const result = this.db.prepare(
      `UPDATE agm_cpa_mail_queue
         SET status = 'pending', attempts = 0, last_error = '', updated_at = ?
         WHERE id = ? AND status != 'sent'`
    ).run(nowIso(), id);
    return Number(result.changes) > 0;
  }
  markScheduledRun(job, runDate, status, error2 = "") {
    this.db.prepare(
      `INSERT INTO agm_cpa_scheduled_runs (job, run_date, ran_at, status, error)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           ran_at = VALUES(ran_at), status = VALUES(status), error = VALUES(error)`
    ).run(job, runDate, nowIso(), status, cleanText(error2, 1e3));
  }
  getScheduledRun(job, runDate) {
    const row = this.db.prepare("SELECT status, ran_at, error FROM agm_cpa_scheduled_runs WHERE job = ? AND run_date = ?").get(job, runDate);
    return row ? { status: String(row.status), ran_at: String(row.ran_at), error: String(row.error || "") } : null;
  }
  rowToServiceFile(row) {
    return {
      id: String(row.id),
      serviceCode: String(row.service_code),
      serviceTitle: String(row.service_title),
      topFolder: String(row.top_folder),
      relativePath: String(row.relative_path),
      fileName: String(row.file_name),
      extension: String(row.extension),
      size: Number(row.size) || 0
    };
  }
  listServiceFiles(serviceCode, query) {
    const where = [];
    const params = [];
    if (serviceCode) {
      where.push("service_code = ?");
      params.push(serviceCode);
    }
    if (query) {
      where.push("(file_name LIKE ? OR relative_path LIKE ? OR service_title LIKE ?)");
      const pattern = `%${query}%`;
      params.push(pattern, pattern, pattern);
    }
    const sql = `SELECT id, service_code, service_title, top_folder, relative_path,
                        file_name, extension, size
                 FROM agm_cpa_service_files
                 ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
                 ORDER BY service_code ASC, relative_path ASC`;
    const rows = this.db.prepare(sql).all(...params);
    return rows.map((row) => this.rowToServiceFile(row));
  }
  getServiceFile(id) {
    const row = this.db.prepare(
      `SELECT id, service_code, service_title, top_folder, relative_path,
                file_name, extension, size
         FROM agm_cpa_service_files WHERE id = ?`
    ).get(id);
    return row ? this.rowToServiceFile(row) : null;
  }
  getServiceFileContentPath(id) {
    const file = this.getServiceFile(id);
    if (!file) return null;
    const serviceRoot = path.resolve(this.serviceFilesDir, file.serviceCode);
    const candidate = path.resolve(serviceRoot, file.relativePath);
    const rel = path.relative(serviceRoot, candidate);
    if (rel.startsWith("..") || path.isAbsolute(rel)) return null;
    return candidate;
  }
  rowToServiceRecord(row) {
    let payload = {};
    try {
      payload = JSON.parse(String(row.payload_json || "{}"));
    } catch {
      payload = {};
    }
    return {
      id: String(row.id),
      serviceCode: String(row.service_code),
      formCode: String(row.form_code),
      date: String(row.entry_date || ""),
      model: String(row.model || ""),
      vin: String(row.vin || ""),
      title: String(row.title || ""),
      payload,
      createdAt: String(row.created_at || ""),
      updatedAt: String(row.updated_at || "")
    };
  }
  listServiceRecords(serviceCode, formCode, query) {
    const conditions = ["service_code = ?"];
    const params = [serviceCode];
    if (formCode) {
      conditions.push("form_code = ?");
      params.push(formCode);
    }
    if (query) {
      conditions.push("(title LIKE ? OR model LIKE ? OR vin LIKE ?)");
      const pattern = `%${query}%`;
      params.push(pattern, pattern, pattern);
    }
    const rows = this.db.prepare(
      `SELECT id, service_code, form_code, entry_date, model, vin, title,
                payload_json, created_at, updated_at
         FROM agm_cpa_service_records
         WHERE ${conditions.join(" AND ")}
         ORDER BY updated_at DESC, id DESC
         LIMIT 300`
    ).all(...params);
    return rows.map((row) => this.rowToServiceRecord(row));
  }
  getServiceRecord(id) {
    const row = this.db.prepare(
      `SELECT id, service_code, form_code, entry_date, model, vin, title,
                payload_json, created_at, updated_at
         FROM agm_cpa_service_records WHERE id = ?`
    ).get(id);
    return row ? this.rowToServiceRecord(row) : null;
  }
  createServiceRecord(input) {
    const now = nowIso();
    const id = `sr-${crypto3.randomUUID()}`;
    this.db.prepare(
      `INSERT INTO agm_cpa_service_records
          (id, service_code, form_code, entry_date, model, vin, title, payload_json, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      cleanText(input.serviceCode, 64),
      cleanText(input.formCode, 64),
      cleanText(input.date, 40),
      cleanText(input.model, 64),
      cleanText(input.vin, 64),
      cleanText(input.title, 255),
      JSON.stringify(input.payload ?? {}),
      now,
      now
    );
    return this.getServiceRecord(id);
  }
  updateServiceRecord(id, input) {
    const current = this.getServiceRecord(id);
    if (!current) return null;
    this.db.prepare(
      `UPDATE agm_cpa_service_records
         SET entry_date = ?, model = ?, vin = ?, title = ?, payload_json = ?, updated_at = ?
         WHERE id = ?`
    ).run(
      input.date !== void 0 ? cleanText(input.date, 40) : current.date,
      input.model !== void 0 ? cleanText(input.model, 64) : current.model,
      input.vin !== void 0 ? cleanText(input.vin, 64) : current.vin,
      input.title !== void 0 ? cleanText(input.title, 255) : current.title,
      input.payload !== void 0 ? JSON.stringify(input.payload) : JSON.stringify(current.payload),
      nowIso(),
      id
    );
    return this.getServiceRecord(id);
  }
  deleteServiceRecord(id) {
    const result = this.db.prepare("DELETE FROM agm_cpa_service_records WHERE id = ?").run(id);
    return Number(result.changes) > 0;
  }
  listAuditKpis(from, to) {
    const rows = this.db.prepare(
      `SELECT model_code, status, total_points
         FROM agm_cpa_documents
         WHERE doc_type = 'report' AND doc_date >= ? AND doc_date <= ?`
    ).all(normalizeDate(from), normalizeDate(to));
    const map = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const model = String(row.model_code || "\u2014") || "\u2014";
      if (!map.has(model)) {
        map.set(model, {
          model,
          audits: 0,
          completedAudits: 0,
          defects: 0,
          averagePoints: 0,
          totalPoints: 0
        });
      }
      const target = map.get(model);
      target.audits += 1;
      if (row.status === "completed") {
        target.completedAudits += 1;
        target.totalPoints += Number(row.total_points) || 0;
      }
    }
    const defectRows = this.db.prepare(
      `SELECT d.model_code, COUNT(def.id) AS defects, AVG(d.total_points) AS avg_points
         FROM agm_cpa_documents d
         LEFT JOIN agm_cpa_audit_defects def ON def.document_id = d.id
         WHERE d.doc_type = 'report' AND d.status = 'completed'
           AND d.doc_date >= ? AND d.doc_date <= ?
         GROUP BY d.model_code`
    ).all(normalizeDate(from), normalizeDate(to));
    for (const row of defectRows) {
      const model = String(row.model_code || "\u2014") || "\u2014";
      const target = map.get(model) || { model, audits: 0, completedAudits: 0, defects: 0, averagePoints: 0, totalPoints: 0 };
      target.averagePoints = Number(row.avg_points) || 0;
      target.defects = Number(row.defects) || 0;
      map.set(model, target);
    }
    return [...map.values()].sort((a, b) => a.model.localeCompare(b.model, "ru"));
  }
  listChecklistKpis(from, to) {
    const rows = this.db.prepare(
      `SELECT audit_type, model, status, result, ng_count
         FROM agm_cpa_checklist_runs
         WHERE audit_date >= ? AND audit_date <= ?`
    ).all(normalizeDate(from), normalizeDate(to));
    const map = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const auditType = String(row.audit_type);
      const model = String(row.model || "All");
      const key = `${auditType}:${model}`;
      if (!map.has(key)) {
        map.set(key, {
          auditType,
          model,
          runs: 0,
          completed: 0,
          ngRuns: 0,
          ngItems: 0
        });
      }
      const target = map.get(key);
      target.runs += 1;
      if (row.status === "completed") target.completed += 1;
      if (row.status === "completed" && row.result === "NG") target.ngRuns += 1;
      target.ngItems += Number(row.ng_count) || 0;
    }
    return [...map.values()].sort(
      (a, b) => `${a.auditType}:${a.model}`.localeCompare(`${b.auditType}:${b.model}`, "ru")
    );
  }
  getPlanExecution(from, to) {
    const rows = this.db.prepare(
      `SELECT id, plan_date, shift_code, payload_json, auditor_names
         FROM agm_cpa_shift_plans
         WHERE plan_date >= ? AND plan_date <= ?
         ORDER BY plan_date DESC, updated_at DESC`
    ).all(normalizeDate(from), normalizeDate(to));
    const summary = {
      dateFrom: normalizeDate(from),
      dateTo: normalizeDate(to),
      plans: 0,
      plannedActivities: 0,
      completedActivities: 0,
      totalFact: 0,
      totalPoints: 0,
      rows: []
    };
    for (const row of rows) {
      const plan = jsonParse(
        row.payload_json,
        null
      );
      if (!plan) continue;
      const stats = calculateShiftPlanStats(plan);
      summary.plans += 1;
      summary.plannedActivities += stats.totalActivities;
      summary.completedActivities += stats.completedActivities;
      summary.totalFact += stats.totalFact;
      summary.totalPoints += stats.totalPoints;
      summary.rows.push({
        id: String(row.id),
        date: String(row.plan_date || ""),
        shift: String(row.shift_code || ""),
        completedActivities: stats.completedActivities,
        totalActivities: stats.totalActivities,
        totalFact: stats.totalFact,
        totalPoints: stats.totalPoints,
        auditorNames: String(row.auditor_names || "")
      });
    }
    return summary;
  }
  getDashboard(from, to) {
    const registry = this.queryRegistryRows({ from, to });
    const totals = {
      total: registry.length,
      open: 0,
      closed: 0,
      overdue: 0,
      dueSoon: 0,
      byClass: {},
      byModel: {},
      byWorkshop: {},
      byFoundBy: {},
      byCategoryGroup: {},
      byCategory: {},
      reactionSheets: { total: 0, open: 0, closed: 0 }
    };
    const agingMap = /* @__PURE__ */ new Map();
    const classByWorkshopMap = /* @__PURE__ */ new Map();
    const responsibleMap = /* @__PURE__ */ new Map();
    const trendMap = /* @__PURE__ */ new Map();
    for (const item of registry) {
      if (item.status === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E") totals.closed += 1;
      else totals.open += 1;
      if (item.status === "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435" && item.daysOpen > 28) totals.overdue += 1;
      if (item.status === "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435" && item.daysOpen >= 22 && item.daysOpen <= 28) totals.dueSoon += 1;
      addToCount(totals.byClass, item.defectClass || "\u2014");
      addToCount(totals.byModel, item.model || "\u2014");
      addToCount(totals.byWorkshop, item.workshop || "\u2014");
      addToCount(totals.byFoundBy, item.foundBy || "\u2014");
      addToCount(totals.byCategoryGroup, item.categoryGroup || "\u2014");
      addToCount(totals.byCategory, item.categoryName || "\u2014");
      if (!agingMap.has(item.workshop || "\u2014")) {
        agingMap.set(item.workshop || "\u2014", {
          workshop: item.workshop || "\u2014",
          buckets: Object.fromEntries(QRR_AGING_BUCKETS.map((bucket) => [bucket.label, 0])),
          total: 0
        });
      }
      const aging = agingMap.get(item.workshop || "\u2014");
      aging.buckets[item.agingBucket] = (aging.buckets[item.agingBucket] || 0) + 1;
      aging.total += 1;
      if (!classByWorkshopMap.has(item.workshop || "\u2014")) {
        classByWorkshopMap.set(item.workshop || "\u2014", {
          workshop: item.workshop || "\u2014",
          classes: {},
          total: 0
        });
      }
      const classRow = classByWorkshopMap.get(item.workshop || "\u2014");
      classRow.classes[item.defectClass || "\u2014"] = (classRow.classes[item.defectClass || "\u2014"] || 0) + 1;
      classRow.total += 1;
      if (item.status === "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435") {
        const key = `${item.responsible || "\u2014"}|${item.workshop || "\u2014"}|${item.defectClass || "\u2014"}`;
        if (!responsibleMap.has(key)) {
          responsibleMap.set(key, {
            responsible: item.responsible || "\u2014",
            workshop: item.workshop || "\u2014",
            defectClass: item.defectClass || "\u2014",
            count: 0
          });
        }
        responsibleMap.get(key).count += 1;
      }
      if (item.discoveredAt) {
        if (!trendMap.has(item.discoveredAt)) {
          trendMap.set(item.discoveredAt, { date: item.discoveredAt, opened: 0, closed: 0 });
        }
        trendMap.get(item.discoveredAt).opened += 1;
      }
      if (item.status === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E" && item.closedAt) {
        if (!trendMap.has(item.closedAt)) {
          trendMap.set(item.closedAt, { date: item.closedAt, opened: 0, closed: 0 });
        }
        trendMap.get(item.closedAt).closed += 1;
      }
    }
    totals.reactionSheets = { total: totals.total, open: totals.open, closed: totals.closed };
    return {
      generatedAt: nowIso(),
      period: { from: normalizeDate(from), to: normalizeDate(to) },
      totals,
      agingByWorkshop: [...agingMap.values()].sort((a, b) => b.total - a.total),
      classByWorkshop: [...classByWorkshopMap.values()].sort((a, b) => b.total - a.total),
      openByResponsible: [...responsibleMap.values()].sort((a, b) => b.count - a.count),
      trend: [...trendMap.values()].sort((a, b) => a.date.localeCompare(b.date)),
      audits: this.listAuditKpis(from, to),
      checklists: this.listChecklistKpis(from, to),
      planExecution: this.getPlanExecution(from, to)
    };
  }
};
function buildDefaultDateRange(days = 90) {
  const to = /* @__PURE__ */ new Date();
  const from = new Date(to.getTime() - Math.max(1, days) * 864e5);
  return { from: localDateIso(from), to: localDateIso(to) };
}

// src/server/cpa/routes.ts
var import_multer = __toESM(require_multer(), 1);
import fs4 from "node:fs";

// src/data/serviceDisk.ts
var CPA_SERVICE_DISK = [
  { number: 1, code: "biw", title: "BIW Audit", folder: "1. BIW Audit" },
  { number: 2, code: "bip", title: "BIP Audit", folder: "2. BIP Audit" },
  { number: 3, code: "airflow", title: "Airflow", folder: "3. Airflow" },
  { number: 4, code: "torque", title: "Torque", folder: "4. Torque" },
  { number: 5, code: "full_cpa", title: "Full CPA", folder: "5. Full CPA" },
  { number: 6, code: "eu_marking", title: "EU-marking", folder: "6. EU-marking" },
  { number: 7, code: "es", title: "ES", folder: "7. ES" },
  { number: 8, code: "dynamic_cpa", title: "Dynamic CPA", folder: "8. Dynamic CPA" },
  { number: 9, code: "static_cpa", title: "Static CPA", folder: "9. Static CPA" },
  { number: 10, code: "wa", title: "WA", folder: "10. WA" },
  { number: 11, code: "laps_30", title: "30 \u043A\u0440\u0443\u0433\u043E\u0432", folder: "11. 30 \u043A\u0440\u0443\u0433\u043E\u0432" },
  { number: 12, code: "pipeline", title: "Pipeline", folder: "12. Pipeline" }
];
var CPA_MISC_SERVICE_CODE = "misc";
var CPA_TOP_LEVEL_ORDER = [
  ...CPA_SERVICE_DISK.map((service) => service.code),
  CPA_MISC_SERVICE_CODE
];
var CPA_SERVICE_RECORD_FORMS = {
  airflow: ["airflow_report"],
  full_cpa: ["repair_after_cpa"],
  es: ["gap_flushness"],
  wa: ["wa_result"],
  laps_30: ["laps30_result"],
  weekly: ["weekly_monitor"]
};

// src/server/cpa/excel.ts
import ExcelJS from "exceljs";
function parseIsoDate(value) {
  if (!value) return null;
  const date = /* @__PURE__ */ new Date(`${value.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}
function buildRegistryWorkbook(rows, title = "CPA QRR Feedback Report") {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "AGM CPA \xB7 AutoCars web";
  workbook.created = /* @__PURE__ */ new Date();
  const sheet = workbook.addWorksheet("\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0443\u0447\u0451\u0442\u0430", {
    views: [{ state: "frozen", ySplit: 2 }],
    pageSetup: {
      paperSize: 9,
      orientation: "landscape",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0
    }
  });
  const headers = [
    "\u0414\u0430\u0442\u0430",
    "\u041C\u043E\u0434\u0435\u043B\u044C",
    "VIN",
    "\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u043E",
    "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0434\u0435\u0444\u0435\u043A\u0442\u0430",
    "\u041A\u043B\u0430\u0441\u0441 \u0434\u0435\u0444\u0435\u043A\u0442\u0430",
    "\u0426\u0435\u0445",
    "\u041E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439",
    "\u0421\u0442\u0430\u0442\u0443\u0441",
    "\u0414\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F",
    "\u041D\u0435\u0437\u0430\u043A\u0440\u044B\u0442\u043E, \u0434\u043D\u0435\u0439",
    "\u0421\u0442\u0430\u0442\u0443\u0441 \u043F\u0440\u043E\u0441\u0440\u043E\u0447\u043A\u0438",
    "\u0413\u0440\u0443\u043F\u043F\u0430 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438",
    "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F",
    "\u041B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F"
  ];
  sheet.mergeCells(1, 1, 1, headers.length);
  const titleCell = sheet.getCell(1, 1);
  titleCell.value = title;
  titleCell.font = { name: "Calibri", size: 15, bold: true, color: { argb: "FF111827" } };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF6E7A8" } };
  sheet.getRow(1).height = 26;
  const headerRow = sheet.getRow(2);
  headers.forEach((header, index) => {
    const cell = headerRow.getCell(index + 1);
    cell.value = header;
    cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FF111827" } };
    cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF2F2F2" } };
    cell.border = {
      top: { style: "thin", color: { argb: "FF9CA3AF" } },
      left: { style: "thin", color: { argb: "FF9CA3AF" } },
      bottom: { style: "thin", color: { argb: "FF9CA3AF" } },
      right: { style: "thin", color: { argb: "FF9CA3AF" } }
    };
  });
  headerRow.height = 34;
  sheet.autoFilter = {
    from: { row: 2, column: 1 },
    to: { row: 2, column: headers.length }
  };
  const widths = [12, 8, 16, 16, 68, 8, 14, 20, 12, 12, 10, 18, 16, 30, 22];
  widths.forEach((width, index) => {
    sheet.getColumn(index + 1).width = width;
  });
  let rowIndex = 3;
  for (const row of rows) {
    const values = [
      parseIsoDate(row.discoveredAt),
      row.model,
      row.vin,
      row.foundBy,
      row.description,
      row.defectClass,
      row.workshop,
      row.responsible,
      row.status,
      parseIsoDate(row.closedAt),
      row.daysOpen,
      row.agingBucket,
      row.categoryGroup,
      row.categoryName,
      row.reactionDocumentId || ""
    ];
    const excelRow = sheet.getRow(rowIndex);
    values.forEach((value, index) => {
      const cell = excelRow.getCell(index + 1);
      cell.value = value;
      cell.font = { name: "Calibri", size: 10 };
      cell.alignment = {
        vertical: "top",
        wrapText: index === 4 || index === 13,
        horizontal: index === 5 || index === 10 ? "center" : "left"
      };
      cell.border = {
        top: { style: "hair", color: { argb: "FFCBD5E1" } },
        left: { style: "hair", color: { argb: "FFCBD5E1" } },
        bottom: { style: "hair", color: { argb: "FFCBD5E1" } },
        right: { style: "hair", color: { argb: "FFCBD5E1" } }
      };
      if (index === 0 || index === 9) cell.numFmt = "dd.mm.yyyy";
    });
    rowIndex += 1;
  }
  return workbook;
}
async function workbookToBuffer(workbook) {
  const data = await workbook.xlsx.writeBuffer();
  return Buffer.isBuffer(data) ? data : Buffer.from(data);
}

// src/server/cpa/importers.ts
import ExcelJS2 from "exceljs";
function rawCellText(value) {
  if (value === null || value === void 0) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "object") {
    if ("richText" in value) {
      const rich = value.richText || [];
      return rich.map((part) => part.text || "").join("").replace(/\u200c/g, "");
    }
    const maybe = value;
    if (maybe.text !== void 0) return rawCellText(maybe.text);
    if (maybe.result !== void 0) return rawCellText(maybe.result);
    return "";
  }
  return String(value).replace(/\u200c/g, "").replace(/\u00a0/g, " ");
}
function cellText(value) {
  return clean2(rawCellText(value));
}
function clean2(value) {
  return String(value ?? "").replace(/\u200c/g, "").replace(/\s+/g, " ").trim();
}
function hasCyrillic(value) {
  return /[А-Яа-яЁё]/.test(value);
}
function russianTitle(raw) {
  if (!raw) return "";
  const parts = raw.split(/\s*\/\s*|\r?\n+/).map((part) => clean2(part)).filter(Boolean);
  const cyr = parts.filter(hasCyrillic);
  if (cyr.length > 0) return cyr.reduce((best, item) => item.length > best.length ? item : best, "");
  return clean2(raw);
}
function numberValue(value) {
  if (value === null || value === void 0 || value === "") return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const cleaned = String(value).replace(",", ".").replace(/[^\d.-]/g, "");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}
function parseDateValue(value) {
  if (value === null || value === void 0) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "number") {
    const millis = Math.round((value - 25569) * 864e5);
    const date2 = new Date(millis);
    return Number.isNaN(date2.getTime()) ? "" : date2.toISOString().slice(0, 10);
  }
  const text = cellText(value);
  if (!text) return "";
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const ru = text.match(/^(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4})/);
  if (ru) return `${ru[3]}-${String(Number(ru[2])).padStart(2, "0")}-${String(Number(ru[1])).padStart(2, "0")}`;
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}
async function loadWorkbook(buffer) {
  const workbook = new ExcelJS2.Workbook();
  await workbook.xlsx.load(buffer);
  for (const sheet of workbook.worksheets) {
    for (const range of [...sheet.model.merges || []]) {
      try {
        sheet.unMergeCells(range);
      } catch {
      }
    }
  }
  return workbook;
}
function findSheet(workbook, namePart) {
  const wanted = namePart.toLowerCase();
  return workbook.worksheets.find((sheet) => sheet.name.toLowerCase().includes(wanted)) || workbook.worksheets[0];
}
function findHeaderCell(sheet, predicate, maxRows = 25, maxCols = 25) {
  for (let row = 1; row <= Math.min(sheet.rowCount, maxRows); row += 1) {
    for (let col = 1; col <= Math.min(sheet.columnCount, maxCols); col += 1) {
      const text = clean2(cellText(sheet.getCell(row, col).value)).toLowerCase();
      if (text && predicate(text)) return { row, col };
    }
  }
  return null;
}
function findHeaderRow(sheet, predicates, maxRows = 25, maxCols = 30) {
  for (let row = 1; row <= Math.min(sheet.rowCount, maxRows); row += 1) {
    const texts = [];
    for (let col = 1; col <= Math.min(sheet.columnCount, maxCols); col += 1) {
      const text = clean2(cellText(sheet.getCell(row, col).value)).toLowerCase();
      if (text) texts.push(text);
    }
    if (predicates.every((predicate) => texts.some(predicate))) return row;
  }
  return null;
}
function detectColumns(sheet, headerRow, matchers, maxCols = 30) {
  const result = {};
  for (let col = 1; col <= Math.min(sheet.columnCount, maxCols); col += 1) {
    const text = clean2(cellText(sheet.getCell(headerRow, col).value)).toLowerCase();
    if (!text) continue;
    for (const matcher of matchers) {
      if (result[matcher.key]) continue;
      if (matcher.test(text)) result[matcher.key] = col;
    }
  }
  return result;
}
function makeUniqueCode(item, used) {
  const base = item.code || "item";
  const count = used.get(base) || 0;
  used.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}
function parseTorqueSheet(sheet) {
  let code = 1;
  let title = null;
  let headerRow = 0;
  for (let row = 1; row <= Math.min(sheet.rowCount, 12); row += 1) {
    for (let col = 1; col <= Math.min(sheet.columnCount, 25); col += 1) {
      const text = clean2(cellText(sheet.getCell(row, col).value)).toLowerCase();
      if (!text) continue;
      if (text.includes("s/n") || text.includes("\u5E8F\u53F7") || /^no\./.test(text)) {
        if (!headerRow) {
          code = col;
          headerRow = row;
        }
      }
      if (text.includes("assembly") || text.includes("\u88C5\u914D\u5185\u5BB9") || text.includes("job description") || text.includes("\u4F5C\u4E1A\u63CF\u8FF0")) {
        title = col;
      }
    }
    if (headerRow && title) break;
  }
  if (!headerRow) return [];
  if (!title) title = 2;
  let dataStart = 0;
  for (let row = headerRow + 1; row <= Math.min(sheet.rowCount, 250); row += 1) {
    const value = clean2(cellText(sheet.getCell(row, code).value));
    if (/^\d+$/.test(value)) {
      dataStart = row;
      break;
    }
  }
  if (!dataStart) return [];
  let tool = null;
  let qty = null;
  let torque = null;
  let connection = null;
  let connectionIsDescription = false;
  let min = null;
  let max = null;
  for (let row = headerRow; row < dataStart; row += 1) {
    for (let col = 1; col <= Math.min(sheet.columnCount, 25); col += 1) {
      const text = clean2(cellText(sheet.getCell(row, col).value)).toLowerCase();
      if (!text) continue;
      if (text.includes("tools") || text.includes("\u043D\u0430\u0441\u0430\u0434\u043A\u0430")) tool = col;
      if (text.includes("detection") || text.includes("\u68C0\u6D4B\u70B9\u6570") || text.includes("\u7528\u91CF")) qty = col;
      if (text.includes("\u529B\u77E9") || text.includes("moment")) torque = col;
      if (text.includes("connection") || text.includes("\u8FDE\u63A5\u7279\u6027") || text.includes("\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435")) {
        connection = col;
        connectionIsDescription = text.includes("\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435") && !text.includes("characteristic") && !text.includes("\u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A");
      }
      if (text.includes("\u4E0B\u9650") || text.includes("\u043D\u0438\u0436\u043D\u044F\u044F \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F")) min = col;
      if (text.includes("\u4E0A\u9650") || text.includes("\u0432\u0435\u0440\u0445\u043D\u044F\u044F \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F")) max = col;
    }
  }
  if (!min) min = 10;
  if (!max) max = min + 1;
  if (!torque) torque = 6;
  if (!qty) qty = 5;
  const columns = {
    code,
    title,
    tool,
    qty,
    torque,
    connection,
    min,
    max,
    group: code > 1 && clean2(cellText(sheet.getCell(dataStart, code - 1).value)) ? code - 1 : null
  };
  const used = /* @__PURE__ */ new Map();
  const items = [];
  let currentGroup = "Torque";
  let emptyRows = 0;
  for (let row = dataStart; row <= Math.min(sheet.rowCount, dataStart + 260); row += 1) {
    const rawCode = clean2(cellText(sheet.getCell(row, columns.code).value));
    const rawTitle = rawCellText(sheet.getCell(row, columns.title).value).trim();
    if (!rawCode || !/^\d+$/.test(rawCode)) {
      emptyRows += 1;
      if (emptyRows > 30 && !clean2(rawTitle)) break;
      continue;
    }
    emptyRows = 0;
    if (!clean2(rawTitle)) continue;
    if (columns.group) {
      const group = clean2(cellText(sheet.getCell(row, columns.group).value));
      if (group) currentGroup = group;
    }
    const item = {
      code: "",
      group: currentGroup,
      title: russianTitle(rawTitle) || clean2(rawTitle),
      description: clean2(rawTitle),
      unit: "\u041D\u043C"
    };
    item.code = makeUniqueCode({ ...item, code: rawCode }, used);
    if (columns.tool) {
      const tool2 = clean2(cellText(sheet.getCell(row, columns.tool).value));
      if (tool2) item.method = tool2;
    }
    if (columns.qty) {
      const quantity = numberValue(cellText(sheet.getCell(row, columns.qty).value));
      if (quantity !== null) item.qty = quantity;
    }
    if (columns.torque) {
      const target = clean2(cellText(sheet.getCell(row, columns.torque).value));
      if (target) item.target = target;
    }
    if (columns.connection) {
      const reference = clean2(cellText(sheet.getCell(row, columns.connection).value));
      if (reference) item.reference = reference;
    }
    if (connectionIsDescription && item.reference && !hasCyrillic(item.title) && hasCyrillic(item.reference) && !/нейтральн|соединени/i.test(item.reference)) {
      item.title = item.reference;
    }
    const lower = numberValue(cellText(sheet.getCell(row, columns.min).value));
    const upper = numberValue(cellText(sheet.getCell(row, columns.max).value));
    if (lower !== null) item.min = lower;
    if (upper !== null) item.max = upper;
    items.push(item);
    if (items.length >= 500) break;
  }
  return items;
}
function parseDynamicSheet(sheet) {
  const statusCell = findHeaderCell(sheet, (text) => text.replace(/\s+/g, "").toUpperCase() === "OK/NG", 20, 20);
  if (!statusCell) throw new Error("\u0412 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0435 Dynamic \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A OK/NG");
  const items = [];
  let currentGroup = clean2(cellText(sheet.getCell(statusCell.row, 1).value)) || "Pre-Drive test";
  let index = 0;
  for (let row = statusCell.row + 1; row <= Math.min(sheet.rowCount, 500); row += 1) {
    const title = clean2(cellText(sheet.getCell(row, 1).value));
    const status = clean2(cellText(sheet.getCell(row, statusCell.col).value));
    const translation = clean2(cellText(sheet.getCell(row, statusCell.col + 1).value));
    if (title && !status && !translation) {
      currentGroup = title;
      continue;
    }
    if (!title) continue;
    index += 1;
    items.push({
      code: `D${String(index).padStart(2, "0")}`,
      group: currentGroup,
      title: translation || title,
      description: title
    });
    if (items.length >= 500) break;
  }
  return items;
}
function parseEuSheet(sheet) {
  const headerRow = findHeaderCell(
    sheet,
    (text) => text.includes("\u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430") || text.includes("part no./appr"),
    25,
    25
  )?.row || 12;
  const items = [];
  const used = /* @__PURE__ */ new Map();
  let section = "";
  let component = "";
  for (let row = headerRow + 1; row <= sheet.rowCount; row += 1) {
    const sectionValue = clean2(cellText(sheet.getCell(row, 2).value));
    const componentValue = clean2(cellText(sheet.getCell(row, 3).value));
    const itemNo = clean2(cellText(sheet.getCell(row, 4).value));
    const partNumber = clean2(cellText(sheet.getCell(row, 7).value));
    const english = clean2(cellText(sheet.getCell(row, 8).value));
    const russian = clean2(cellText(sheet.getCell(row, 9).value));
    if (sectionValue) section = sectionValue;
    if (componentValue) component = componentValue;
    if (/^\d+$/.test(itemNo)) {
      const title = russian || component || english || partNumber || `\u041F\u043E\u0437\u0438\u0446\u0438\u044F D${itemNo}`;
      const item = {
        code: "",
        group: component || section,
        title,
        description: [component, english, russian].filter(Boolean).join(" / ")
      };
      item.code = makeUniqueCode({ ...item, code: `D${String(Number(itemNo)).padStart(3, "0")}` }, used);
      const side = clean2(cellText(sheet.getCell(row, 6).value));
      if (side) item.side = side;
      const method = clean2(cellText(sheet.getCell(row, 5).value));
      if (method) item.method = method;
      if (partNumber) item.partNumber = partNumber;
      const mark = clean2(cellText(sheet.getCell(row, 13).value));
      if (mark) item.reference = mark;
      items.push(item);
    } else if (items.length > 0 && (partNumber || english || russian)) {
      const last = items[items.length - 1];
      const meta = { ...last.meta || {} };
      const variants = Array.isArray(meta.variants) ? [...meta.variants] : [];
      variants.push({
        partNumber,
        english,
        russian,
        partMark: clean2(cellText(sheet.getCell(row, 13).value))
      });
      meta.variants = variants;
      last.meta = meta;
    }
    if (items.length >= 1e3) break;
  }
  return items;
}
function parsePipelineSheet(sheet) {
  const headerRow = findHeaderCell(
    sheet,
    (text) => text.includes("\u5E8F\u53F7") || text.includes("program"),
    15,
    20
  )?.row || 5;
  const items = [];
  const used = /* @__PURE__ */ new Map();
  let currentGroup = "";
  let headerFound = false;
  for (let row = headerRow; row <= sheet.rowCount; row += 1) {
    const no = clean2(cellText(sheet.getCell(row, 1).value));
    const risk = clean2(cellText(sheet.getCell(row, 2).value));
    const title = clean2(cellText(sheet.getCell(row, 3).value));
    if (!no && !title) continue;
    if (row <= headerRow + 1 && !headerFound) {
      headerFound = true;
      continue;
    }
    if (/^\d{1,2}$/.test(no) && title) {
      currentGroup = title;
      continue;
    }
    if (!/^\d+\.\d+$/.test(no) || !title) continue;
    const target = clean2(cellText(sheet.getCell(row, 4).value)) || clean2(cellText(sheet.getCell(row, 5).value));
    const item = {
      code: "",
      group: currentGroup,
      title,
      description: title
    };
    item.code = makeUniqueCode({ ...item, code: no }, used);
    if (target) {
      item.target = target;
      const lower = target.match(/≥\s*([\d.,]+)/);
      if (lower) item.min = Number(lower[1].replace(",", "."));
    }
    const unit = clean2(cellText(sheet.getCell(row, 14).value));
    if (unit) item.unit = unit;
    const requirement = clean2(cellText(sheet.getCell(row, 18).value));
    if (requirement) item.reference = requirement;
    const meta = {};
    const metaMap = [
      ["risk", 2],
      ["design", 6],
      ["envelope", 8],
      ["chain", 9],
      ["actual", 10],
      ["responsible", 19]
    ];
    for (const [key, col] of metaMap) {
      const value = clean2(cellText(sheet.getCell(row, col).value));
      if (value) meta[key] = value;
    }
    if (Object.keys(meta).length > 0) item.meta = meta;
    items.push(item);
    if (items.length >= 1e3) break;
  }
  return items;
}
function parseGenericSheet(sheet) {
  let headerRow = 0;
  let cols = {};
  for (let row = 1; row <= Math.min(sheet.rowCount, 30); row += 1) {
    const found = detectColumns(
      sheet,
      row,
      [
        { key: "code", test: (text) => /^(№|no\.?|код|code|п\/п|номер)$/.test(text) || text.includes("sn") },
        {
          key: "title",
          test: (text) => text.includes("\u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435") || text.includes("\u043F\u0443\u043D\u043A\u0442") || text.includes("checklist") || text.includes("item") || text.includes("\u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D")
        },
        { key: "group", test: (text) => text.includes("\u0440\u0430\u0437\u0434\u0435\u043B") || text.includes("\u0433\u0440\u0443\u043F\u043F\u0430") || text.includes("section") },
        { key: "min", test: (text) => text.includes("\u043C\u0438\u043D") || text.includes("\u4E0B\u9650") || text === "min" },
        { key: "max", test: (text) => text.includes("\u043C\u0430\u043A\u0441") || text.includes("\u4E0A\u9650") || text === "max" },
        { key: "target", test: (text) => text.includes("\u043D\u043E\u0440\u043C\u0430") || text.includes("target") || text.includes("spec") },
        { key: "unit", test: (text) => text.includes("\u0435\u0434.") || text.includes("unit") }
      ]
    );
    if (found.title) {
      headerRow = row;
      cols = found;
      break;
    }
  }
  if (!headerRow || !cols.title) {
    throw new Error(
      "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0443 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0430. \u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0442\u0438\u043F\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0442\u0430\u0431\u043B\u0438\u0446\u0430 \u0441 \u043A\u043E\u043B\u043E\u043D\u043A\u0430\u043C\u0438 \u2116 / \u041F\u0443\u043D\u043A\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 / \u0420\u0430\u0437\u0434\u0435\u043B / \u041C\u0438\u043D / \u041C\u0430\u043A\u0441 / \u041D\u043E\u0440\u043C\u0430."
    );
  }
  const items = [];
  let currentGroup = "";
  let index = 0;
  const used = /* @__PURE__ */ new Map();
  for (let row = headerRow + 1; row <= Math.min(sheet.rowCount, headerRow + 1e3); row += 1) {
    const title = clean2(cellText(sheet.getCell(row, cols.title).value));
    if (!title) continue;
    if (cols.group) {
      const group = clean2(cellText(sheet.getCell(row, cols.group).value));
      if (group) currentGroup = group;
    }
    index += 1;
    const rawCode = cols.code ? clean2(cellText(sheet.getCell(row, cols.code).value)) : "";
    const item = {
      code: "",
      group: currentGroup,
      title,
      description: title
    };
    item.code = makeUniqueCode({ ...item, code: rawCode || String(index) }, used);
    if (cols.min) {
      const value = numberValue(cellText(sheet.getCell(row, cols.min).value));
      if (value !== null) item.min = value;
    }
    if (cols.max) {
      const value = numberValue(cellText(sheet.getCell(row, cols.max).value));
      if (value !== null) item.max = value;
    }
    if (cols.target) {
      const value = clean2(cellText(sheet.getCell(row, cols.target).value));
      if (value) item.target = value;
    }
    if (cols.unit) {
      const value = clean2(cellText(sheet.getCell(row, cols.unit).value));
      if (value) item.unit = value;
    }
    items.push(item);
  }
  return items;
}
async function parseChecklistWorkbook(auditType, buffer) {
  const workbook = await loadWorkbook(buffer);
  let sheet;
  let items;
  if (auditType === "torque") {
    sheet = workbook.worksheets[0];
    items = parseTorqueSheet(sheet);
  } else if (auditType === "dynamic_cpa") {
    sheet = findSheet(workbook, "drive audit");
    items = parseDynamicSheet(sheet);
  } else if (auditType === "eu_marking") {
    sheet = findSheet(workbook, "eu marking");
    items = parseEuSheet(sheet);
  } else if (auditType === "pipeline") {
    sheet = findSheet(workbook, "\u9A8C\u6536");
    items = parsePipelineSheet(sheet);
  } else {
    sheet = workbook.worksheets[0];
    items = parseGenericSheet(sheet);
  }
  if (items.length === 0) {
    throw new Error("\u0412 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u043C \u0444\u0430\u0439\u043B\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043D\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0443\u043D\u043A\u0442\u0430 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0430");
  }
  return { items, sheetName: sheet.name };
}
async function parseBatteryWorkbook(buffer) {
  const workbook = await loadWorkbook(buffer);
  const sheet = findSheet(workbook, "\u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u0442\u0447\u0435\u0442");
  const headerRow = findHeaderRow(
    sheet,
    [
      (text) => text.includes("\u043C\u043E\u0434\u0435\u043B\u044C"),
      (text) => text.includes("vin"),
      (text) => text.includes("\u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D") || text.includes("\u0442\u043E\u043A \u0443\u0442\u0435\u0447\u043A")
    ],
    15,
    20
  );
  if (!headerRow) throw new Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0430 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u043E\u0442\u0447\u0451\u0442\u0430 \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043D\u043E\u0433\u043E \u0430\u0443\u0434\u0438\u0442\u0430");
  const cols = detectColumns(sheet, headerRow, [
    { key: "date", test: (text) => text.includes("\u0434\u0430\u0442\u0430") },
    { key: "model", test: (text) => text.includes("\u043C\u043E\u0434\u0435\u043B\u044C") },
    { key: "vin", test: (text) => text === "vin" || text.includes("vin") },
    { key: "auditor", test: (text) => text.includes("\u0430\u0443\u0434\u0438\u0442\u043E\u0440") },
    { key: "voltage", test: (text) => text.includes("\u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D") },
    { key: "leakage", test: (text) => text.includes("\u0442\u043E\u043A \u0443\u0442\u0435\u0447\u043A") }
  ]);
  if (!cols.vin || !cols.model) {
    throw new Error("\u0412 \u043E\u0442\u0447\u0451\u0442\u0435 \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043D\u043E\u0433\u043E \u0430\u0443\u0434\u0438\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B \u043A\u043E\u043B\u043E\u043D\u043A\u0438 \u041C\u043E\u0434\u0435\u043B\u044C/VIN");
  }
  const rows = [];
  let emptyRows = 0;
  for (let row = headerRow + 1; row <= sheet.rowCount; row += 1) {
    const vin = clean2(cellText(sheet.getCell(row, cols.vin).value));
    const model = clean2(cellText(sheet.getCell(row, cols.model).value));
    if (!vin) {
      emptyRows += 1;
      if (emptyRows > 40) break;
      continue;
    }
    emptyRows = 0;
    const auditDate = cols.date ? parseDateValue(sheet.getCell(row, cols.date).value) : "";
    const auditor = cols.auditor ? clean2(cellText(sheet.getCell(row, cols.auditor).value)) : "";
    const voltage = cols.voltage ? numberValue(cellText(sheet.getCell(row, cols.voltage).value)) : null;
    const leakage = cols.leakage ? numberValue(cellText(sheet.getCell(row, cols.leakage).value)) : null;
    if (voltage !== null) {
      rows.push({
        kind: "battery",
        parameter: "voltage",
        auditDate,
        model,
        vin,
        auditor,
        value: voltage,
        unit: "\u0412"
      });
    }
    if (leakage !== null) {
      rows.push({
        kind: "battery",
        parameter: "leakage",
        auditDate,
        model,
        vin,
        auditor,
        value: leakage,
        unit: "\u043C\u0410"
      });
    }
  }
  return rows;
}
async function parseVelocityWorkbook(buffer) {
  const workbook = await loadWorkbook(buffer);
  const sheet = workbook.worksheets[0];
  const headerRow = findHeaderRow(
    sheet,
    [
      (text) => text.includes("\u043C\u043E\u0434\u0435\u043B\u044C") || text === "model",
      (text) => text.includes("vin"),
      (text) => /(^|\s)fl(\s|$)/.test(text) || text.includes("fl \u0434\u0432\u0435\u0440\u044C")
    ],
    20,
    20
  );
  if (!headerRow) throw new Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0430 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u043E\u0442\u0447\u0451\u0442\u0430 Velocity");
  const cols = detectColumns(sheet, headerRow, [
    { key: "date", test: (text) => text.includes("\u0434\u0430\u0442\u0430") },
    { key: "model", test: (text) => text.includes("\u043C\u043E\u0434\u0435\u043B\u044C") || text === "model" },
    { key: "vin", test: (text) => text.includes("vin") },
    { key: "FL", test: (text) => /(^|\s)fl(\s|$)/.test(text) },
    { key: "FR", test: (text) => /(^|\s)fr(\s|$)/.test(text) },
    { key: "RL", test: (text) => /(^|\s)rl(\s|$)/.test(text) },
    { key: "RR", test: (text) => /(^|\s)rr(\s|$)/.test(text) },
    { key: "note", test: (text) => text.includes("\u043F\u0440\u0438\u043C\u0435\u0447\u0430\u043D") || text.includes("note") }
  ]);
  if (!cols.vin || !cols.model) {
    throw new Error("\u0412 \u043E\u0442\u0447\u0451\u0442\u0435 Velocity \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B \u043A\u043E\u043B\u043E\u043D\u043A\u0438 \u041C\u043E\u0434\u0435\u043B\u044C/VIN");
  }
  const rows = [];
  let lastDate = "";
  let lastModel = "";
  let emptyRows = 0;
  for (let row = headerRow + 1; row <= sheet.rowCount; row += 1) {
    const dateRaw = cols.date ? parseDateValue(sheet.getCell(row, cols.date).value) : "";
    if (dateRaw) lastDate = dateRaw;
    const model = cols.model ? clean2(cellText(sheet.getCell(row, cols.model).value)) : "";
    if (model) lastModel = model;
    const vin = clean2(cellText(sheet.getCell(row, cols.vin).value));
    if (!vin) {
      emptyRows += 1;
      if (emptyRows > 40) break;
      continue;
    }
    emptyRows = 0;
    if (!lastDate || !lastModel) continue;
    const note = cols.note ? clean2(cellText(sheet.getCell(row, cols.note).value)) : "";
    for (const parameter of ["FL", "FR", "RL", "RR"]) {
      if (!cols[parameter]) continue;
      const value = numberValue(cellText(sheet.getCell(row, cols[parameter]).value));
      if (value === null) continue;
      rows.push({
        kind: "velocity",
        parameter,
        auditDate: lastDate,
        model: lastModel,
        vin,
        value,
        unit: "\u043C/\u0441",
        note
      });
    }
  }
  return rows;
}

// src/server/cpa/serviceFilePreview.ts
import ExcelJS3 from "exceljs";
var MAX_PREVIEW_ROWS = 1200;
var MAX_PREVIEW_COLUMNS = 80;
async function buildServiceFilePreview(file, absolutePath) {
  const workbook = new ExcelJS3.Workbook();
  await workbook.xlsx.readFile(absolutePath);
  const sheets = workbook.worksheets.map((worksheet) => {
    const rowMap = /* @__PURE__ */ new Map();
    let truncatedRows = false;
    let truncatedColumns = false;
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber > MAX_PREVIEW_ROWS) {
        truncatedRows = true;
        return;
      }
      row.eachCell({ includeEmpty: false }, (cell, columnNumber) => {
        if (cell.value === null || cell.value === void 0) return;
        let text = "";
        try {
          text = cell.text || "";
        } catch {
          const value = cell.value;
          if (value instanceof Date) text = value.toISOString();
          else if (typeof value === "string" || typeof value === "number") text = String(value);
        }
        if (!text.trim()) return;
        if (columnNumber > MAX_PREVIEW_COLUMNS) {
          truncatedColumns = true;
          return;
        }
        let cells = rowMap.get(rowNumber);
        if (!cells) {
          cells = /* @__PURE__ */ new Map();
          rowMap.set(rowNumber, cells);
        }
        cells.set(columnNumber, text);
      });
    });
    let maxColumn = 0;
    for (const cells of rowMap.values()) {
      for (const column of cells.keys()) {
        if (column > maxColumn) maxColumn = column;
      }
    }
    const rows = [...rowMap.entries()].sort(([a], [b]) => a - b).map(([rowNumber, cells]) => ({
      rowNumber,
      cells: Array.from({ length: maxColumn }, (_, index) => cells.get(index + 1) || "")
    }));
    return {
      name: worksheet.name,
      rowCount: rows.length,
      columnCount: maxColumn,
      rows,
      truncatedRows: truncatedRows || worksheet.rowCount > MAX_PREVIEW_ROWS,
      truncatedColumns
    };
  });
  return { file, sheets };
}

// src/server/cpa/mail.ts
import fs3 from "node:fs";
import path2 from "node:path";
import { fileURLToPath as fileURLToPath3 } from "node:url";
import nodemailer from "nodemailer";

// src/utils/excelExport.ts
import ExcelJS4 from "exceljs";

// src/utils/photoCanvas.ts
var STROKE_RATIO = {
  thin: 45e-4,
  medium: 8e-3,
  thick: 0.013
};
function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}
async function renderAnnotatedPhotoDataUrl(sourceUrl, markers, maxDimension = 1600) {
  const img = await loadImageElement(sourceUrl);
  const naturalW = img.naturalWidth || img.width || 1200;
  const naturalH = img.naturalHeight || img.height || 900;
  const scale = Math.min(1, maxDimension / Math.max(naturalW, naturalH));
  const width = Math.max(1, Math.round(naturalW * scale));
  const height = Math.max(1, Math.round(naturalH * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return sourceUrl;
  }
  ctx.drawImage(img, 0, 0, width, height);
  const minDim = Math.min(width, height);
  for (const marker of markers) {
    const cx = marker.x * width;
    const cy = marker.y * height;
    const r = Math.max(8, marker.radius * minDim);
    const lineWidth = Math.max(2.5, minDim * STROKE_RATIO[marker.stroke]);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = marker.color;
    ctx.lineWidth = lineWidth;
    ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
    ctx.shadowBlur = 4;
    ctx.stroke();
    ctx.restore();
  }
  return canvas.toDataURL("image/jpeg", 0.9);
}

// src/utils/excelExport.ts
function estimateExcelRowHeightPt(cells, minHeightPt = 28, lineHeightPt = 14.5, verticalPaddingPt = 8) {
  let maxLines = 1;
  for (const { text, colWidth } of cells) {
    const raw = (text || "").trim();
    if (!raw) continue;
    const charsPerLine = Math.max(8, Math.floor(colWidth * 0.84));
    let lines = 0;
    for (const paragraph of raw.split(/\r?\n/)) {
      const trimmed = paragraph.trim();
      if (!trimmed) {
        lines += 1;
        continue;
      }
      let currentLen = 0;
      let paraLines = 1;
      for (const word of trimmed.split(/\s+/)) {
        if (currentLen === 0) {
          if (word.length <= charsPerLine) {
            currentLen = word.length;
          } else {
            paraLines += Math.ceil(word.length / charsPerLine) - 1;
            currentLen = word.length % charsPerLine || charsPerLine;
          }
        } else if (currentLen + 1 + word.length <= charsPerLine) {
          currentLen += 1 + word.length;
        } else {
          paraLines += 1;
          if (word.length <= charsPerLine) {
            currentLen = word.length;
          } else {
            paraLines += Math.ceil(word.length / charsPerLine) - 1;
            currentLen = word.length % charsPerLine || charsPerLine;
          }
        }
      }
      lines += paraLines;
    }
    if (lines > maxLines) {
      maxLines = lines;
    }
  }
  return Math.max(minHeightPt, Math.ceil(maxLines * lineHeightPt + verticalPaddingPt));
}
async function fetchUrlAsBase64(url) {
  if (typeof fetch !== "function" || typeof FileReader === "undefined") {
    return null;
  }
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}
var THIN_BORDER = {
  top: { style: "thin", color: { argb: "FF1F2937" } },
  left: { style: "thin", color: { argb: "FF1F2937" } },
  bottom: { style: "thin", color: { argb: "FF1F2937" } },
  right: { style: "thin", color: { argb: "FF1F2937" } }
};
function applyBorderRange(sheet, startRow, endRow, startCol, endCol) {
  for (let r = startRow; r <= endRow; r++) {
    for (let c = startCol; c <= endCol; c++) {
      sheet.getCell(r, c).border = THIN_BORDER;
    }
  }
}
async function buildReactionSheetWorkbook(data, logoBase64) {
  const wb = new ExcelJS4.Workbook();
  wb.creator = "AutoCars \u2014 \u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442 \u0438\u0442\u043E\u0433\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0434\u0443\u043A\u0446\u0438\u0438";
  wb.created = /* @__PURE__ */ new Date();
  const sheet = wb.addWorksheet("\u041B\u0438\u0441\u04421", {
    pageSetup: {
      paperSize: 9,
      // A4
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 1,
      horizontalCentered: true,
      verticalCentered: true,
      horizontalDpi: 300,
      verticalDpi: 300,
      printArea: "B2:O41",
      margins: { left: 0.42, right: 0.48, top: 0.38, bottom: 0.5, header: 0.15, footer: 0.15 }
    }
  });
  const colWidths = [0.66, 9.44, 19.11, 8.43, 9.11, 9, 8.43, 8.89, 13.11, 8.43, 8.43, 8.43, 8.43, 8.43, 42.44];
  colWidths.forEach((w, idx) => {
    sheet.getColumn(idx + 1).width = w;
  });
  sheet.mergeCells("C2:O5");
  const titleCell = sheet.getCell("C2");
  titleCell.value = "\u041B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F";
  titleCell.font = { name: "Roboto", size: 18, bold: true, color: { argb: "FF111827" } };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF3F4F6" } };
  applyBorderRange(sheet, 2, 5, 2, 15);
  for (let r = 2; r <= 5; r++) {
    sheet.getRow(r).height = 16;
  }
  const resolvedLogo = logoBase64 !== void 0 ? logoBase64 : await fetchUrlAsBase64("/cpa/assets/branding/agr-logo.png");
  if (resolvedLogo) {
    const logoId = wb.addImage({ base64: resolvedLogo, extension: "png" });
    sheet.addImage(logoId, {
      tl: { col: 1.12, row: 1.2 },
      ext: { width: 108, height: 42 }
    });
  }
  sheet.mergeCells("B6:B15");
  const b6 = sheet.getCell("B6");
  b6.value = "\u0417\u0430\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u0430\u0443\u0434\u0438\u0442\u043E\u0440";
  b6.font = { name: "Roboto", size: 10, bold: true };
  b6.alignment = { horizontal: "center", vertical: "middle", textRotation: 90, wrapText: true };
  b6.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE5E7EB" } };
  sheet.mergeCells("C6:K6");
  const c6 = sheet.getCell("C6");
  c6.value = "\u0414\u0430\u043D\u043D\u044B\u0435 \u043F\u043E \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044E";
  c6.font = { name: "Roboto", size: 10, bold: true };
  c6.alignment = { horizontal: "center", vertical: "middle" };
  c6.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF3F4F6" } };
  sheet.getRow(6).height = 20;
  sheet.mergeCells("L6:O10");
  const l6 = sheet.getCell("L6");
  l6.value = "CPA";
  l6.font = { name: "Roboto", size: 28, bold: true, color: { argb: "FF374151" } };
  l6.alignment = { horizontal: "center", vertical: "middle" };
  const vehicleRows = [
    [7, "\u0422\u0438\u043F \u0430\u0443\u0434\u0438\u0442\u0430", data.auditType],
    [8, "\u041C\u043E\u0434\u0435\u043B\u044C", data.model],
    [9, "\u0412\u0418\u041D", data.vin],
    [10, "\u0414\u0430\u0442\u0430", formatDateRu(data.date)]
  ];
  for (const [r, label, value] of vehicleRows) {
    sheet.getRow(r).height = 20;
    sheet.getCell(r, 3).value = label;
    sheet.getCell(r, 3).font = { name: "Roboto", size: 10, bold: true };
    sheet.getCell(r, 3).alignment = { horizontal: "left", vertical: "middle" };
    sheet.mergeCells(r, 4, r, 11);
    const valCell = sheet.getCell(r, 4);
    valCell.value = value;
    valCell.font = { name: "Roboto", size: 10, bold: true };
    valCell.alignment = { horizontal: "center", vertical: "middle" };
  }
  sheet.mergeCells("C11:O11");
  const c11 = sheet.getCell("C11");
  c11.value = "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0430 (\u0444\u043E\u0442\u043E \u043F\u0440\u0438\u043B\u0430\u0433\u0430\u0435\u0442\u0441\u044F)";
  c11.font = { name: "Roboto", size: 10, bold: true };
  c11.alignment = { horizontal: "center", vertical: "middle" };
  c11.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF3F4F6" } };
  sheet.getRow(11).height = 20;
  sheet.mergeCells("C12:O14");
  const c12 = sheet.getCell("C12");
  c12.value = data.auditorComment;
  c12.font = { name: "Roboto", size: 12, bold: true };
  c12.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
  const commentNeededPt = estimateExcelRowHeightPt(
    [{ text: data.auditorComment, colWidth: 148 }],
    84,
    18,
    12
  );
  const perCommentRowPt = Math.max(28, Math.ceil(commentNeededPt / 3));
  sheet.getRow(12).height = perCommentRowPt;
  sheet.getRow(13).height = perCommentRowPt;
  sheet.getRow(14).height = perCommentRowPt;
  sheet.mergeCells("C15:G15");
  sheet.getCell("C15").value = `\u0414\u0435\u0444\u0435\u043A\u0442: ${[data.defectLevel, data.defectCode].filter(Boolean).join(" ")}`;
  sheet.getCell("C15").font = { name: "Roboto", size: 10, bold: true };
  sheet.getCell("C15").alignment = { horizontal: "left", vertical: "middle" };
  sheet.mergeCells("H15:M15");
  sheet.getCell("H15").value = `\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: ${data.category}`;
  sheet.getCell("H15").font = { name: "Roboto", size: 10, bold: true };
  sheet.getCell("H15").alignment = { horizontal: "left", vertical: "middle" };
  sheet.mergeCells("N15:O15");
  sheet.getCell("N15").value = `\u0426\u0435\u0445: ${data.workshop}`;
  sheet.getCell("N15").font = { name: "Roboto", size: 10, bold: true };
  sheet.getCell("N15").alignment = { horizontal: "left", vertical: "middle" };
  sheet.getRow(15).height = 23;
  applyBorderRange(sheet, 6, 15, 2, 15);
  sheet.mergeCells("B16:B38");
  const b16 = sheet.getCell("B16");
  b16.value = "\u0417\u0430\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0437\u0430 \u043E\u0442\u0447\u0435\u0442 \u043F\u043E \u0434\u0435\u0444\u0435\u043A\u0442\u0443";
  b16.font = { name: "Roboto", size: 10, bold: true };
  b16.alignment = { horizontal: "center", vertical: "middle", textRotation: 90, wrapText: true };
  b16.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE5E7EB" } };
  sheet.mergeCells("C16:E17");
  sheet.getCell("C16").value = "\u041E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0437\u0430 \u043E\u0442\u0447\u0435\u0442 \u043F\u043E \u0434\u0435\u0444\u0435\u043A\u0442\u0443";
  sheet.getCell("C16").font = { name: "Roboto", size: 10, bold: true };
  sheet.getCell("C16").alignment = { horizontal: "center", vertical: "middle", wrapText: true };
  sheet.getRow(16).height = 29;
  sheet.mergeCells("F16:J16");
  sheet.getCell("F16").value = "\u0424\u0430\u043C\u0438\u043B\u0438\u044F";
  sheet.getCell("F16").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("F16").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("K16:N16");
  sheet.getCell("K16").value = "\u0423\u0447\u0430\u0441\u0442\u043E\u043A/\u041F\u043E\u0441\u0442";
  sheet.getCell("K16").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("K16").alignment = { horizontal: "center", vertical: "middle" };
  sheet.getCell("O16").value = "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C";
  sheet.getCell("O16").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("O16").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("F17:J17");
  sheet.getCell("F17").value = data.responsibleName;
  sheet.getCell("F17").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("K17:N17");
  sheet.getCell("K17").value = data.responsibleArea;
  sheet.getCell("K17").alignment = { horizontal: "center", vertical: "middle" };
  sheet.getCell("O17").value = data.responsibleRole;
  sheet.getCell("O17").alignment = { horizontal: "center", vertical: "middle" };
  sheet.getRow(17).height = 24;
  sheet.mergeCells("C18:D18");
  sheet.getCell("C18").value = "\u0421\u043C\u0435\u043D\u0430";
  sheet.getCell("C18").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("C18").alignment = { horizontal: "center", vertical: "middle" };
  sheet.getRow(18).height = 20;
  sheet.getCell("F18").value = 1;
  sheet.getCell("G18").value = 2;
  sheet.getCell("H18").value = 3;
  ["F18", "G18", "H18"].forEach((ref) => {
    sheet.getCell(ref).font = { name: "Roboto", size: 9, bold: true };
    sheet.getCell(ref).alignment = { horizontal: "center", vertical: "middle" };
  });
  sheet.getCell("J18").value = "\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u044F";
  sheet.getCell("J18").font = { name: "Roboto", size: 9, bold: true };
  sheet.mergeCells("C19:E19");
  sheet.getCell("C19").value = "\u0427\u0438\u0441\u043B\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439";
  sheet.getCell("C19").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("C19").alignment = { horizontal: "center", vertical: "middle", wrapText: true };
  sheet.getRow(19).height = 40;
  sheet.getCell("F19").value = data.checkedShift1;
  sheet.getCell("F19").alignment = { horizontal: "center", vertical: "middle" };
  sheet.getCell("G19").value = data.checkedShift2;
  sheet.getCell("G19").alignment = { horizontal: "center", vertical: "middle" };
  sheet.getCell("H19").value = data.checkedShift3;
  sheet.getCell("H19").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("J19:O20");
  sheet.getCell("J19").value = data.notesChecked;
  sheet.getCell("J19").alignment = { horizontal: "left", vertical: "top", wrapText: true };
  sheet.mergeCells("C21:E22");
  sheet.getCell("C21").value = "\u0418\u0437 \u043D\u0438\u0445 \u0441 \u0434\u0435\u0444\u0435\u043A\u0442\u043E\u043C";
  sheet.getCell("C21").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("C21").alignment = { horizontal: "center", vertical: "middle", wrapText: true };
  sheet.getRow(21).height = 29;
  sheet.mergeCells("F21:F22");
  sheet.getCell("F21").value = data.defectShift1;
  sheet.getCell("F21").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("G21:G22");
  sheet.getCell("G21").value = data.defectShift2;
  sheet.getCell("G21").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("H21:H22");
  sheet.getCell("H21").value = data.defectShift3;
  sheet.getCell("H21").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("J21:O23");
  sheet.getCell("J21").value = data.notesDefects.trim() ? `\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u044F: ${data.notesDefects.trim()}` : "\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u044F";
  sheet.getCell("J21").font = { name: "Roboto", size: 9, bold: !data.notesDefects.trim() };
  sheet.getCell("J21").alignment = { horizontal: "left", vertical: "top", wrapText: true };
  sheet.mergeCells("C24:O24");
  const c24 = sheet.getCell("C24");
  c24.value = "\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u0430 \u043D\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 CPA \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u0438!";
  c24.font = { name: "Roboto", size: 10, bold: true };
  c24.alignment = { horizontal: "center", vertical: "middle" };
  c24.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF3F4F6" } };
  sheet.getRow(24).height = 25;
  sheet.mergeCells("C25:O25");
  sheet.getCell("C25").value = "\u041A\u043E\u0440\u043D\u0435\u0432\u0430\u044F \u041F\u0440\u0438\u0447\u0438\u043D\u0430:";
  sheet.getCell("C25").font = { name: "Roboto", size: 10, bold: true };
  sheet.getRow(25).height = 23;
  sheet.mergeCells("C26:O33");
  sheet.getCell("C26").value = data.rootCause;
  sheet.getCell("C26").alignment = { horizontal: "left", vertical: "top", wrapText: true };
  sheet.getRow(34).height = 25;
  sheet.getCell("C34").value = "\u041D\u0435\u0437\u0430\u043C\u0435\u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F:";
  sheet.getCell("C34").font = { name: "Roboto", size: 10, bold: true };
  sheet.mergeCells("L34:N34");
  sheet.getCell("L34").value = "\u0414\u0430\u0442\u0430 \u0432\u043D\u0435\u0434\u0440\u0435\u043D\u0438\u044F:";
  sheet.getCell("L34").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("O34").value = formatDateRu(data.immediateDate);
  sheet.getCell("O34").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("C35:O36");
  sheet.getCell("C35").value = data.immediateActions;
  sheet.getCell("C35").alignment = { horizontal: "left", vertical: "top", wrapText: true };
  sheet.getRow(35).height = 28;
  sheet.getRow(36).height = 28;
  sheet.getRow(37).height = 25;
  sheet.getCell("C37").value = "\u041A\u043E\u0440\u0440\u0435\u043A\u0442\u0438\u0440\u0443\u044E\u0449\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F:";
  sheet.getCell("C37").font = { name: "Roboto", size: 10, bold: true };
  sheet.mergeCells("L37:N37");
  sheet.getCell("L37").value = "\u0414\u0430\u0442\u0430 \u0432\u043D\u0435\u0434\u0440\u0435\u043D\u0438\u044F:";
  sheet.getCell("L37").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("O37").value = formatDateRu(data.correctiveDate);
  sheet.getCell("O37").alignment = { horizontal: "center", vertical: "middle" };
  sheet.getCell("C38").value = data.correctiveActions;
  sheet.getCell("C38").alignment = { horizontal: "left", vertical: "top", wrapText: true };
  sheet.getRow(38).height = 54;
  applyBorderRange(sheet, 16, 38, 2, 15);
  sheet.getRow(39).height = 25;
  sheet.mergeCells("B39:B41");
  const b39 = sheet.getCell("B39");
  b39.value = "\u0417\u0430\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u0438\u043A \u0443\u0447\u0430\u0441\u0442\u043A\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044F";
  b39.font = { name: "Roboto", size: 8, bold: true };
  b39.alignment = { horizontal: "center", vertical: "middle", textRotation: 90, wrapText: true };
  b39.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE5E7EB" } };
  sheet.getCell("C39").value = "\u041A\u043E\u0440\u0440\u0435\u043A\u0442\u0438\u0440\u0443\u044E\u0449\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043E\u0442\u0434\u0435\u043B\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044F:";
  sheet.getCell("C39").font = { name: "Roboto", size: 10, bold: true };
  sheet.mergeCells("L39:N39");
  sheet.getCell("L39").value = "\u0414\u0430\u0442\u0430 \u0432\u043D\u0435\u0434\u0440\u0435\u043D\u0438\u044F:";
  sheet.getCell("L39").font = { name: "Roboto", size: 9, bold: true };
  sheet.getCell("O39").value = formatDateRu(data.qcDate);
  sheet.getCell("O39").alignment = { horizontal: "center", vertical: "middle" };
  sheet.mergeCells("C40:O41");
  sheet.getCell("C40").value = data.qcActions;
  sheet.getCell("C40").alignment = { horizontal: "left", vertical: "top", wrapText: true };
  sheet.getRow(40).height = 30;
  sheet.getRow(41).height = 30;
  applyBorderRange(sheet, 39, 41, 2, 15);
  if (data.photo) {
    const photoSheet = wb.addWorksheet("\u0424\u043E\u0442\u043E \u0434\u0435\u0444\u0435\u043A\u0442\u0430", {
      pageSetup: {
        paperSize: 9,
        orientation: "portrait",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        horizontalCentered: true,
        verticalCentered: true,
        horizontalDpi: 300,
        verticalDpi: 300,
        printArea: "A1:K44",
        margins: { left: 0.35, right: 0.35, top: 0.35, bottom: 0.35, header: 0.15, footer: 0.15 }
      }
    });
    const baked = data.photo.renderedUrl || await renderAnnotatedPhotoDataUrl(data.photo.sourceUrl, data.photo.markers, 1400);
    const imageId = wb.addImage({ base64: baked, extension: "jpeg" });
    const aspect = (data.photo.height || 900) / (data.photo.width || 1200);
    const imgWidth = 580;
    const imgHeight = Math.min(780, Math.round(imgWidth * aspect));
    photoSheet.addImage(imageId, {
      tl: { col: 0.4, row: 0.5 },
      ext: { width: imgWidth, height: imgHeight }
    });
  }
  return wb;
}
function getReactionSheetFilename(data) {
  const safeVin = data.vin || "CPA";
  const safeDate = formatDateRu(data.date) || "draft";
  return `\u041B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F CPA ${safeDate} ${safeVin}.xlsx`;
}

// src/server/cpa/mail.ts
var PROJECT_ROOT2 = fileURLToPath3(new URL("./", import.meta.url));
var REPORT_TIMEZONE2 = process.env.CPA_REPORT_TIMEZONE?.trim() || "Europe/Moscow";
function envFlag(name, fallback = false) {
  const raw = process.env[name]?.trim().toLowerCase();
  if (!raw) return fallback;
  return raw === "1" || raw === "true" || raw === "yes" || raw === "on";
}
function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST?.trim());
}
function parseAddressList2(raw) {
  if (!raw) return [];
  return raw.split(/[;,]/).map((part) => part.trim()).filter(Boolean);
}
function workshopEmailMap() {
  const raw = process.env.CPA_WORKSHOP_EMAILS_JSON?.trim();
  if (!raw) return /* @__PURE__ */ new Map();
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return /* @__PURE__ */ new Map();
    const map = /* @__PURE__ */ new Map();
    for (const [key, value] of Object.entries(parsed)) {
      const list = Array.isArray(value) ? value.map(String) : typeof value === "string" ? value.split(/[;,]/) : [];
      const emails = list.map((item) => item.trim()).filter(Boolean);
      if (emails.length > 0) map.set(key.trim().toLowerCase(), emails);
    }
    return map;
  } catch {
    return /* @__PURE__ */ new Map();
  }
}
function reactionRecipients(workshop) {
  const to = new Set(parseAddressList2(process.env.CPA_REACTION_EMAIL_TO));
  const mapped = workshopEmailMap().get(workshop.trim().toLowerCase());
  if (mapped) mapped.forEach((email) => to.add(email));
  const cc = parseAddressList2(process.env.CPA_REACTION_EMAIL_CC);
  return { to: [...to], cc };
}
function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function htmlShell(title, body) {
  return `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:#f5f4f0;font-family:Arial,'Segoe UI',sans-serif;color:#0f172a">
  <div style="max-width:840px;margin:0 auto;padding:24px">
    <div style="background:#0f172a;color:#fff;padding:18px 22px;border-radius:14px 14px 0 0">
      <div style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.75">AGM \xB7 CPA</div>
      <div style="font-size:22px;font-weight:800;margin-top:4px">${escapeHtml(title)}</div>
    </div>
    <div style="background:#fff;border-radius:0 0 14px 14px;padding:22px;border:1px solid #e2e8f0;border-top:0">
      ${body}
      <p style="margin:22px 0 0;font-size:12px;color:#64748b">
        \u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0438\u0441\u044C\u043C\u043E \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0438\u0441\u0430 AGM CPA. \u041D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0439\u0442\u0435 \u043D\u0430 \u043D\u0435\u0433\u043E \u2014 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.
      </p>
    </div>
  </div>
</body></html>`;
}
function mailRow(label, value) {
  return `<tr>
    <td style="padding:7px 10px;border-bottom:1px solid #e2e8f0;color:#64748b;width:36%">${escapeHtml(label)}</td>
    <td style="padding:7px 10px;border-bottom:1px solid #e2e8f0;font-weight:600">${escapeHtml(value || "\u2014")}</td>
  </tr>`;
}
function sanitizeReactionForWorkbook(data) {
  if (!data.photo) return data;
  if (data.photo.renderedUrl) return data;
  return { ...data, photo: null };
}
function readLogoBase64() {
  const file = path2.join(PROJECT_ROOT2, "public", "assets", "branding", "agr-logo.png");
  try {
    return fs3.readFileSync(file).toString("base64");
  } catch {
    return null;
  }
}
async function reactionAttachment(data) {
  try {
    const safe = sanitizeReactionForWorkbook(data);
    const workbook = await buildReactionSheetWorkbook(safe, readLogoBase64());
    const buffer = await workbookToBuffer(workbook);
    return {
      filename: getReactionSheetFilename(data),
      contentBase64: buffer.toString("base64"),
      contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    };
  } catch (error2) {
    console.warn("[CPA MAIL] \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0444\u043E\u0440\u043C\u0438\u0440\u043E\u0432\u0430\u0442\u044C Excel \u043B\u0438\u0441\u0442\u0430 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F:", error2.message);
    return null;
  }
}
function reactionEmailHtml(data, options = {}) {
  const rows = [
    mailRow("\u0422\u0438\u043F \u0430\u0443\u0434\u0438\u0442\u0430", data.auditType),
    mailRow("\u041C\u043E\u0434\u0435\u043B\u044C", data.model),
    mailRow("VIN", data.vin),
    mailRow("\u0414\u0430\u0442\u0430", formatDateRu(data.date)),
    mailRow("\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F", [data.categoryGroup, data.category].filter(Boolean).join(" / ")),
    mailRow("\u041A\u043E\u0434 \u0434\u0435\u0444\u0435\u043A\u0442\u0430", data.defectCode),
    mailRow("\u041A\u043B\u0430\u0441\u0441 \u0434\u0435\u0444\u0435\u043A\u0442\u0430", data.defectLevel),
    mailRow("\u0426\u0435\u0445", data.workshop),
    mailRow("\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435", data.auditorComment)
  ].join("");
  return htmlShell(
    `\u041B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \xB7 ${data.defectLevel || "\u0434\u0435\u0444\u0435\u043A\u0442"} \xB7 ${data.model || "\u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C"}`,
    `<p style="margin:0 0 14px;line-height:1.55">
      \u041F\u043E \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430\u043C CPA-\u0430\u0443\u0434\u0438\u0442\u0430 \u0432\u044B\u043F\u0438\u0441\u0430\u043D \u043B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F. \u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043A\u043E\u0440\u043D\u0435\u0432\u0443\u044E \u043F\u0440\u0438\u0447\u0438\u043D\u0443,
      \u043D\u0435\u0437\u0430\u043C\u0435\u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0438 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u0438\u0440\u0443\u044E\u0449\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u0430 \u0442\u0430\u043A\u0436\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.
    </p>
    <table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table>
    ${options.link ? `<p style="margin:18px 0 0"><a href="${escapeHtml(options.link)}" style="display:inline-block;padding:10px 16px;background:#0f172a;color:#fff;text-decoration:none;border-radius:8px;font-weight:700">\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0438\u0441</a></p>` : ""}`
  );
}
function reactionEmailText(data) {
  return [
    `CPA: \u043B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F`,
    `\u0422\u0438\u043F \u0430\u0443\u0434\u0438\u0442\u0430: ${data.auditType}`,
    `\u041C\u043E\u0434\u0435\u043B\u044C: ${data.model}`,
    `VIN: ${data.vin}`,
    `\u0414\u0430\u0442\u0430: ${formatDateRu(data.date)}`,
    `\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: ${data.category}`,
    `\u041A\u043E\u0434 \u0434\u0435\u0444\u0435\u043A\u0442\u0430: ${data.defectCode}`,
    `\u041A\u043B\u0430\u0441\u0441 \u0434\u0435\u0444\u0435\u043A\u0442\u0430: ${data.defectLevel}`,
    `\u0426\u0435\u0445: ${data.workshop}`,
    `\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435: ${data.auditorComment}`
  ].join("\n");
}
async function queueReactionEmail(store, data, options) {
  const recipients = reactionRecipients(data.workshop);
  const attachment = await reactionAttachment(data);
  let status = "pending";
  let lastError = "";
  if (!envFlag("CPA_AUTO_EMAIL_REACTIONS", true)) {
    status = "blocked";
    lastError = "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043B\u0438\u0441\u0442\u043E\u0432 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0430 (CPA_AUTO_EMAIL_REACTIONS=0)";
  } else if (!smtpConfigured()) {
    status = "blocked";
    lastError = "SMTP \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D. \u0417\u0430\u0434\u0430\u0439\u0442\u0435 SMTP_HOST/SMTP_FROM \u0432 .env \u0438 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.";
  } else if (recipients.to.length === 0) {
    status = "blocked";
    lastError = "\u041D\u0435 \u0437\u0430\u0434\u0430\u043D\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0438: CPA_REACTION_EMAIL_TO \u0438\u043B\u0438 CPA_WORKSHOP_EMAILS_JSON";
  }
  const subject = `CPA: \u043B\u0438\u0441\u0442 \u0440\u0435\u0430\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F ${data.defectLevel || ""} ${data.model || ""} ${data.vin || ""}`.trim();
  const id = store.queueMail({
    kind: "reaction",
    to: recipients.to,
    cc: recipients.cc,
    subject,
    html: reactionEmailHtml(data, { link: options.baseUrl }),
    text: reactionEmailText(data),
    attachments: attachment ? [attachment] : [],
    relatedDocumentId: options.reactionDocumentId,
    status,
    lastError
  });
  return { id, status };
}
function simpleTable(headers, rows) {
  return `<table style="border-collapse:collapse;width:100%;font-size:13px;margin-top:12px">
    <thead><tr>${headers.map(
    (header) => `<th style="background:#f1f5f9;border:1px solid #cbd5e1;padding:7px 8px;text-align:left">${escapeHtml(header)}</th>`
  ).join("")}</tr></thead>
    <tbody>${rows.map(
    (row) => `<tr>${row.map(
      (cell) => `<td style="border:1px solid #e2e8f0;padding:6px 8px;vertical-align:top">${escapeHtml(cell)}</td>`
    ).join("")}</tr>`
  ).join("")}</tbody>
  </table>`;
}
function dashboardHtml(data) {
  const summary = simpleTable(
    ["\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C", "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435"],
    [
      ["\u0412\u0441\u0435\u0433\u043E \u0434\u0435\u0444\u0435\u043A\u0442\u043E\u0432 \u043F\u0435\u0440\u0438\u043E\u0434\u0430", data.totals.total],
      ["\u0412 \u0440\u0430\u0431\u043E\u0442\u0435", data.totals.open],
      ["\u0417\u0430\u043A\u0440\u044B\u0442\u043E", data.totals.closed],
      ["\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u0431\u043E\u043B\u0435\u0435 28 \u0434\u043D\u0435\u0439", data.totals.overdue],
      ["\u0410\u0443\u0434\u0438\u0442\u043E\u0432 (\u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E)", data.audits.reduce((sum, row) => sum + row.completedAudits, 0)],
      ["\u0427\u0435\u043A-\u043B\u0438\u0441\u0442\u043E\u0432 (\u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E)", data.checklists.reduce((sum, row) => sum + row.completed, 0)],
      ["\u041F\u043B\u0430\u043D\u043E\u0432 \u0441\u043C\u0435\u043D\u044B", data.planExecution.plans]
    ]
  );
  const byModel = simpleTable(
    ["\u041C\u043E\u0434\u0435\u043B\u044C", "\u0414\u0435\u0444\u0435\u043A\u0442\u043E\u0432"],
    Object.entries(data.totals.byModel).map(([model, total]) => [model, total])
  );
  return htmlShell(
    "\u0421\u0443\u0442\u043E\u0447\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442 CPA",
    `<p style="margin:0 0 12px;line-height:1.55">
      \u041F\u0435\u0440\u0438\u043E\u0434: <b>${escapeHtml(formatDateRu(data.period.from))}</b> \u2014 <b>${escapeHtml(formatDateRu(data.period.to))}</b>.
      \u041F\u043E\u043B\u043D\u044B\u0439 \u0440\u0435\u0435\u0441\u0442\u0440 \u0434\u0435\u0444\u0435\u043A\u0442\u043E\u0432 \u2014 \u0432\u043E \u0432\u043B\u043E\u0436\u0435\u043D\u0438\u0438 Excel.
    </p>
    ${summary}
    <h3 style="margin:22px 0 4px;font-size:16px">\u0414\u0435\u0444\u0435\u043A\u0442\u044B \u043F\u043E \u043C\u043E\u0434\u0435\u043B\u044F\u043C</h3>
    ${byModel}`
  );
}
function planExecutionHtml(plan) {
  return htmlShell(
    "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u043D\u0430 \u0430\u0443\u0434\u0438\u0442\u0430",
    `<p style="margin:0 0 12px;line-height:1.55">
      \u041F\u0435\u0440\u0438\u043E\u0434: <b>${escapeHtml(formatDateRu(plan.dateFrom))}</b> \u2014 <b>${escapeHtml(formatDateRu(plan.dateTo))}</b>.
    </p>
    ${simpleTable(
      ["\u041F\u043B\u0430\u043D \u0441\u043C\u0435\u043D", "\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0435\u0439 \u0432 \u043F\u043B\u0430\u043D\u0435", "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E", "\u0410\u0432\u0442\u043E", "\u0411\u0430\u043B\u043B\u044B"],
      [[plan.plans, plan.plannedActivities, plan.completedActivities, plan.totalFact, plan.totalPoints]]
    )}
    ${plan.rows.length > 0 ? `<h3 style="margin:22px 0 4px;font-size:16px">\u041F\u043E \u0441\u043C\u0435\u043D\u0430\u043C</h3>${simpleTable(
      ["\u0414\u0430\u0442\u0430", "\u0421\u043C\u0435\u043D\u0430", "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E", "\u041F\u043B\u0430\u043D", "\u0410\u0432\u0442\u043E", "\u0411\u0430\u043B\u043B\u044B", "\u0410\u0443\u0434\u0438\u0442\u043E\u0440\u044B"],
      plan.rows.map((row) => [
        formatDateRu(row.date),
        row.shift,
        row.completedActivities,
        row.totalActivities,
        row.totalFact,
        row.totalPoints,
        row.auditorNames || "\u2014"
      ])
    )}` : '<p style="margin-top:14px;color:#64748b">\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u043F\u043B\u0430\u043D\u043E\u0432 \u0441\u043C\u0435\u043D \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 \u043D\u0435\u0442.</p>'}`
  );
}
function buildStatusForRecipients(to) {
  if (!smtpConfigured()) {
    return { status: "blocked", lastError: "SMTP \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D. \u0417\u0430\u0434\u0430\u0439\u0442\u0435 SMTP_HOST \u0438 SMTP_FROM \u0432 .env." };
  }
  if (to.length === 0) {
    return { status: "blocked", lastError: "\u041D\u0435 \u0437\u0430\u0434\u0430\u043D\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0438 \u043E\u0442\u0447\u0451\u0442\u0430 \u0432 .env." };
  }
  return { status: "pending", lastError: "" };
}
async function queueDailyReport(store, options) {
  const to = parseAddressList2(process.env.CPA_DAILY_EMAIL_TO);
  const data = store.getDashboard(options.from, options.to);
  const registry = store.listRegistryAll({ from: options.from, to: options.to });
  const workbook = buildRegistryWorkbook(registry, "CPA QRR Feedback Report \xB7 \u0441\u0443\u0442\u043E\u0447\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442");
  const buffer = await workbookToBuffer(workbook);
  const attachment = {
    filename: `CPA \u0441\u0443\u0442\u043E\u0447\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442 ${options.to}.xlsx`,
    contentBase64: buffer.toString("base64"),
    contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  };
  const state = buildStatusForRecipients(to);
  const id = store.queueMail({
    kind: "daily_report",
    to,
    subject: `CPA: \u0441\u0443\u0442\u043E\u0447\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442 \u0437\u0430 ${formatDateRu(options.to)}`,
    html: dashboardHtml(data),
    text: `\u0421\u0443\u0442\u043E\u0447\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442 CPA \u0437\u0430 ${formatDateRu(options.to)}. \u0414\u0435\u0444\u0435\u043A\u0442\u043E\u0432: ${data.totals.total}, \u0432 \u0440\u0430\u0431\u043E\u0442\u0435: ${data.totals.open}.`,
    attachments: [attachment],
    status: state.status,
    lastError: state.lastError
  });
  return { id, status: state.status, ...state.lastError ? { lastError: state.lastError } : {} };
}
function queuePlanReport(store, options) {
  const to = parseAddressList2(process.env.CPA_PLAN_EMAIL_TO);
  const plan = store.getPlanExecution(options.from, options.to);
  const state = buildStatusForRecipients(to);
  const id = store.queueMail({
    kind: "plan_report",
    to,
    subject: `CPA: \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u043D\u0430 \u0430\u0443\u0434\u0438\u0442\u0430 \u0437\u0430 ${formatDateRu(options.to)}`,
    html: planExecutionHtml(plan),
    text: `\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u043D\u0430 \u0430\u0443\u0434\u0438\u0442\u0430 \u0437\u0430 ${formatDateRu(options.to)}: ${plan.completedActivities}/${plan.plannedActivities}.`,
    status: state.status,
    lastError: state.lastError
  });
  return { id, status: state.status, ...state.lastError ? { lastError: state.lastError } : {} };
}
function senderFromEnv() {
  const email = process.env.SMTP_FROM_EMAIL?.trim();
  return process.env.SMTP_FROM?.trim() || (email ? `${process.env.SMTP_FROM_NAME?.trim() || "MBS CPA"} <${email}>` : "AutoCars CPA <autocars@local>");
}
function transportFromEnv() {
  const host = process.env.SMTP_HOST?.trim() || "";
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS || "";
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: envFlag("SMTP_SECURE", false),
    requireTLS: envFlag("SMTP_REQUIRE_TLS", false),
    ...user ? { auth: { user, pass } } : {},
    tls: {
      rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== "0"
    }
  });
}
var sending = false;
async function sendPendingMail(store) {
  if (sending) return { sent: 0, failed: 0, skipped: true };
  if (!smtpConfigured()) return { sent: 0, failed: 0, skipped: true };
  sending = true;
  let sent = 0;
  let failed = 0;
  let transporter = null;
  try {
    const pending = store.listPendingMail(25);
    if (pending.length === 0) return { sent, failed, skipped: false };
    transporter = transportFromEnv();
    const from = senderFromEnv();
    for (const entry of pending) {
      if (entry.item.to.length === 0) {
        store.blockMail(entry.item.id, "\u041D\u0435 \u0437\u0430\u0434\u0430\u043D\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0438 \u043F\u0438\u0441\u044C\u043C\u0430");
        continue;
      }
      const attachments = entry.attachments.filter((item) => item.filename && item.contentBase64).map((item) => ({
        filename: item.filename,
        content: Buffer.from(item.contentBase64, "base64"),
        ...item.contentType ? { contentType: item.contentType } : {}
      }));
      try {
        await transporter.sendMail({
          from,
          to: entry.item.to.join(", "),
          ...entry.item.cc.length > 0 ? { cc: entry.item.cc.join(", ") } : {},
          subject: entry.item.subject,
          html: entry.html,
          text: entry.text,
          attachments
        });
        store.markMailSent(entry.item.id);
        sent += 1;
      } catch (error2) {
        const message = error2?.message || String(error2);
        store.markMailFailed(entry.item.id, message, entry.item.attempts + 1);
        failed += 1;
      }
    }
  } finally {
    transporter?.close();
    sending = false;
  }
  return { sent, failed, skipped: false };
}
function mailSettingsStatus(store) {
  const time = (name, fallback) => process.env[name]?.trim() || fallback;
  return {
    configured: smtpConfigured(),
    host: process.env.SMTP_HOST?.trim() || "",
    port: Number(process.env.SMTP_PORT || 587),
    secure: envFlag("SMTP_SECURE", false),
    requireTLS: envFlag("SMTP_REQUIRE_TLS", false),
    from: senderFromEnv(),
    reactionTo: parseAddressList2(process.env.CPA_REACTION_EMAIL_TO),
    dailyTo: parseAddressList2(process.env.CPA_DAILY_EMAIL_TO),
    planTo: parseAddressList2(process.env.CPA_PLAN_EMAIL_TO),
    autoEmailReactions: envFlag("CPA_AUTO_EMAIL_REACTIONS", true),
    dailyEnabled: envFlag("CPA_DAILY_REPORT_ENABLED", false),
    planEnabled: envFlag("CPA_PLAN_REPORT_ENABLED", false),
    dailyTime: time("CPA_DAILY_REPORT_TIME", "08:00"),
    planTime: time("CPA_PLAN_REPORT_TIME", "08:10"),
    timezone: REPORT_TIMEZONE2,
    queue: store.listMailQueue(100)
  };
}

// src/server/cpa/routes.ts
var upload = (0, import_multer.default)({
  storage: import_multer.default.memoryStorage(),
  limits: { fileSize: 30 * 1024 * 1024, files: 1 }
});
var SERVICE_FILE_MIME = {
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg"
};
function nowIso2() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function clean3(value, maxLen = 500) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, maxLen);
}
function queryString(value) {
  if (typeof value === "string") return value.trim() || void 0;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0].trim() || void 0;
  return void 0;
}
function isValidIsoDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}
function resolvePeriod(query, defaultDays = 90) {
  const fallback = buildDefaultDateRange(defaultDays);
  const fromRaw = queryString(query.from);
  const toRaw = queryString(query.to);
  let from = fromRaw && isValidIsoDate(fromRaw) ? fromRaw : fallback.from;
  let to = toRaw && isValidIsoDate(toRaw) ? toRaw : fallback.to;
  if (from > to) [from, to] = [to, from];
  return { from, to };
}
function requestBaseUrl(req) {
  const origin = process.env.CPA_PUBLIC_URL?.trim().replace(/\/+$/, "") || `${req.protocol}://${req.get("host")}`;
  return `${origin}/cpa`;
}
function registryFilters(query) {
  return {
    from: queryString(query.from),
    to: queryString(query.to),
    model: queryString(query.model),
    vin: queryString(query.vin),
    status: queryString(query.status),
    workshop: queryString(query.workshop),
    foundBy: queryString(query.foundBy),
    defectClass: queryString(query.defectClass),
    categoryGroup: queryString(query.categoryGroup),
    category: queryString(query.category),
    responsible: queryString(query.responsible),
    q: queryString(query.q),
    limit: Number(queryString(query.limit)) || void 0,
    offset: Number(queryString(query.offset)) || void 0
  };
}
function sanitizeRegistryPatch(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const raw = body;
  const patch = {};
  const allowedText = [
    "model",
    "vin",
    "foundBy",
    "description",
    "workshop",
    "responsible",
    "categoryGroup",
    "categoryName"
  ];
  for (const key of allowedText) {
    if (typeof raw[key] === "string") {
      patch[key] = clean3(raw[key], 1e3);
    }
  }
  if (typeof raw.discoveredAt === "string" && raw.discoveredAt.trim()) {
    if (!isValidIsoDate(raw.discoveredAt.trim())) return null;
    patch.discoveredAt = raw.discoveredAt.trim();
  }
  if (typeof raw.defectClass === "string") {
    patch.defectClass = raw.defectClass.trim();
  }
  if (raw.status === "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435" || raw.status === "\u0417\u0430\u043A\u0440\u044B\u0442\u043E") {
    patch.status = raw.status;
  }
  if (raw.closedAt === null || typeof raw.closedAt === "string") {
    if (raw.closedAt === null || raw.closedAt.trim() === "") {
      patch.closedAt = null;
    } else if (isValidIsoDate(raw.closedAt.trim())) {
      patch.closedAt = raw.closedAt.trim();
    } else {
      return null;
    }
  }
  return patch;
}
function sanitizeAnswers(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const result = {};
  for (const [code, value] of Object.entries(raw)) {
    if (!value || typeof value !== "object" || Array.isArray(value)) continue;
    const answer = value;
    const status = answer.status === "ok" || answer.status === "ng" || answer.status === "na" || answer.status === "pending" ? answer.status : "pending";
    result[code] = {
      status,
      ...typeof answer.value === "string" ? { value: answer.value.slice(0, 500) } : {},
      ...typeof answer.comment === "string" ? { comment: answer.comment.slice(0, 1e3) } : {},
      ...answer.photo ? { photo: answer.photo } : {}
    };
  }
  return result;
}
function qrrReactionAuditType(foundBy) {
  const normalized = foundBy.trim().toLowerCase();
  const found = CPA_AUDIT_TYPES.find(
    (item) => item.qrrCode.toLowerCase() === normalized || item.label.toLowerCase() === normalized
  );
  return found?.reportType || found?.label || foundBy || "CPA";
}
function error(res, status, message) {
  res.status(status).json({ error: message });
}
function ensureFile(req, res) {
  if (!req.file) {
    error(res, 400, "\u0424\u0430\u0439\u043B \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D");
    return null;
  }
  if (!req.file.originalname.toLowerCase().endsWith(".xlsx")) {
    error(res, 400, "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0444\u0430\u0439\u043B\u044B Excel .xlsx");
    return null;
  }
  return req.file;
}
function registerCpaRoutes(app, deps) {
  const { db, cpa } = deps;
  app.get("/api/cpa/meta", (_req, res) => {
    res.json({
      meta: cpa.getMeta(),
      controlPlan: cpa.listControlPlan(),
      specs: cpa.listSpecs(),
      serverTime: nowIso2()
    });
  });
  app.get("/api/cpa/service-files", requireEditor, (req, res) => {
    try {
      res.json({
        items: cpa.listServiceFiles(
          queryString(req.query.service),
          queryString(req.query.q)
        )
      });
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.get("/api/cpa/service-files/:id/preview", requireEditor, async (req, res) => {
    const file = cpa.getServiceFile(String(req.params.id || ""));
    if (!file) {
      error(res, 404, "\u0424\u0430\u0439\u043B \u0441\u0435\u0440\u0432\u0438\u0441\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
      return;
    }
    if (file.extension !== "xlsx") {
      error(res, 400, "\u0422\u0430\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F .xlsx");
      return;
    }
    const absolutePath = cpa.getServiceFileContentPath(file.id);
    if (!absolutePath || !fs4.existsSync(absolutePath)) {
      error(res, 404, "\u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B \u0444\u0430\u0439\u043B\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u043D\u0430 \u0434\u0438\u0441\u043A\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430");
      return;
    }
    try {
      res.json(await buildServiceFilePreview(file, absolutePath));
    } catch (err) {
      error(res, 422, `\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C xlsx: ${err.message}`);
    }
  });
  app.get("/api/cpa/service-files/:id/content", requireEditor, (req, res) => {
    const file = cpa.getServiceFile(String(req.params.id || ""));
    if (!file) {
      error(res, 404, "\u0424\u0430\u0439\u043B \u0441\u0435\u0440\u0432\u0438\u0441\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
      return;
    }
    const absolutePath = cpa.getServiceFileContentPath(file.id);
    if (!absolutePath || !fs4.existsSync(absolutePath)) {
      error(res, 404, "\u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B \u0444\u0430\u0439\u043B\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u043D\u0430 \u0434\u0438\u0441\u043A\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430");
      return;
    }
    const mime = SERVICE_FILE_MIME[file.extension] || "application/octet-stream";
    const download = queryString(req.query.download) === "1" || file.extension === "xlsx";
    res.setHeader("Content-Type", mime);
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader(
      "Content-Disposition",
      `${download ? "attachment" : "inline"}; filename*=UTF-8''${encodeURIComponent(file.fileName)}`
    );
    res.setHeader("Cache-Control", "private, max-age=3600");
    res.sendFile(absolutePath);
  });
  app.get("/api/cpa/service-records", requireEditor, (req, res) => {
    const service = queryString(req.query.service);
    const form = queryString(req.query.form);
    if (!service) {
      error(res, 400, "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u0441\u0435\u0440\u0432\u0438\u0441");
      return;
    }
    try {
      res.json({
        items: cpa.listServiceRecords(service, form, queryString(req.query.q))
      });
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.get("/api/cpa/service-records/:id", requireEditor, (req, res) => {
    const item = cpa.getServiceRecord(String(req.params.id || ""));
    if (!item) {
      error(res, 404, "\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u0435\u0440\u0432\u0438\u0441\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      return;
    }
    res.json({ item });
  });
  app.post("/api/cpa/service-records", requireEditor, (req, res) => {
    const serviceCode = clean3(req.body?.serviceCode, 64);
    const formCode = clean3(req.body?.formCode, 64);
    if (!serviceCode || !formCode) {
      error(res, 400, "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u044B \u0441\u0435\u0440\u0432\u0438\u0441 \u0438 \u0444\u043E\u0440\u043C\u0430");
      return;
    }
    if (!(CPA_SERVICE_RECORD_FORMS[serviceCode] || []).includes(formCode)) {
      error(res, 400, "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0430\u044F \u0444\u043E\u0440\u043C\u0430 \u0434\u043B\u044F \u0441\u0435\u0440\u0432\u0438\u0441\u0430");
      return;
    }
    if (!req.body?.payload || typeof req.body.payload !== "object" || Array.isArray(req.body.payload)) {
      error(res, 400, "\u041F\u043E\u043B\u0435 payload \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C");
      return;
    }
    try {
      const item = cpa.createServiceRecord({
        serviceCode,
        formCode,
        date: clean3(req.body?.date, 40),
        model: clean3(req.body?.model, 64),
        vin: clean3(req.body?.vin, 64),
        title: clean3(req.body?.title, 255),
        payload: req.body.payload
      });
      res.status(201).json({ item });
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.put("/api/cpa/service-records/:id", requireEditor, (req, res) => {
    const current = cpa.getServiceRecord(String(req.params.id || ""));
    if (!current) {
      error(res, 404, "\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u0435\u0440\u0432\u0438\u0441\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      return;
    }
    if (req.body?.payload !== void 0 && (typeof req.body.payload !== "object" || req.body.payload === null || Array.isArray(req.body.payload))) {
      error(res, 400, "\u041F\u043E\u043B\u0435 payload \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C");
      return;
    }
    try {
      const item = cpa.updateServiceRecord(current.id, {
        date: req.body?.date !== void 0 ? clean3(req.body.date, 40) : void 0,
        model: req.body?.model !== void 0 ? clean3(req.body.model, 64) : void 0,
        vin: req.body?.vin !== void 0 ? clean3(req.body.vin, 64) : void 0,
        title: req.body?.title !== void 0 ? clean3(req.body.title, 255) : void 0,
        payload: req.body?.payload
      });
      res.json({ item });
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.delete("/api/cpa/service-records/:id", requireEditor, (req, res) => {
    const deleted = cpa.deleteServiceRecord(String(req.params.id || ""));
    if (!deleted) {
      error(res, 404, "\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u0435\u0440\u0432\u0438\u0441\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      return;
    }
    res.json({ ok: true });
  });
  app.get("/api/cpa/control-plan", (_req, res) => {
    res.json({ items: cpa.listControlPlan(), facts: cpa.getControlPlanFacts() });
  });
  app.put("/api/cpa/control-plan", requireEditor, (req, res) => {
    const body = req.body;
    const entries = Array.isArray(body) ? body : Array.isArray(body?.items) ? body.items : null;
    if (!entries) {
      error(res, 400, "\u041E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F \u043C\u0430\u0441\u0441\u0438\u0432 \u0441\u0442\u0440\u043E\u043A \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0430");
      return;
    }
    try {
      res.json({
        items: cpa.updateControlPlan(entries),
        facts: cpa.getControlPlanFacts()
      });
    } catch (err) {
      error(res, 400, err.message);
    }
  });
  app.get("/api/cpa/specs", (_req, res) => {
    res.json({ items: cpa.listSpecs() });
  });
  app.patch("/api/cpa/specs/:id", requireLead, (req, res) => {
    const update = {};
    for (const key of ["specMin", "specMax", "target"]) {
      if (req.body?.[key] === null) update[key] = null;
      else if (req.body?.[key] !== void 0) {
        const n = Number(req.body[key]);
        if (!Number.isFinite(n)) {
          error(res, 400, "\u0413\u0440\u0430\u043D\u0438\u0446\u0430/\u0446\u0435\u043B\u044C \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0447\u0438\u0441\u043B\u043E\u043C \u0438\u043B\u0438 null");
          return;
        }
        update[key] = n;
      }
    }
    const saved = cpa.updateSpec(req.params.id, update);
    if (!saved) {
      error(res, 404, "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C SPC \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
      return;
    }
    res.json({ item: saved });
  });
  app.get("/api/cpa/registry", (req, res) => {
    try {
      res.json(cpa.listRegistry(registryFilters(req.query)));
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.get("/api/cpa/registry/export", async (req, res) => {
    try {
      const items = cpa.listRegistryAll(registryFilters(req.query));
      const workbook = buildRegistryWorkbook(items);
      const buffer = await workbookToBuffer(workbook);
      const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="cpa-qrr-${stamp}.xlsx"; filename*=UTF-8''${encodeURIComponent(
          `CPA QRR Feedback Report ${stamp}.xlsx`
        )}`
      );
      res.end(buffer);
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.get("/api/cpa/registry/:id", (req, res) => {
    const id = Number(req.params.id);
    const item = Number.isInteger(id) ? cpa.getRegistryRow(id) : null;
    if (!item) {
      error(res, 404, "\u0417\u0430\u043F\u0438\u0441\u044C \u0440\u0435\u0435\u0441\u0442\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      return;
    }
    res.json({ item });
  });
  app.put("/api/cpa/registry/:id", requireEditor, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      error(res, 400, "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440");
      return;
    }
    const patch = sanitizeRegistryPatch(req.body);
    if (!patch) {
      error(res, 400, "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438");
      return;
    }
    const updated = cpa.updateRegistryRow(id, patch);
    if (!updated) {
      error(res, 404, "\u0417\u0430\u043F\u0438\u0441\u044C \u0440\u0435\u0435\u0441\u0442\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      return;
    }
    res.json({ item: updated });
  });
  app.post("/api/cpa/registry/:id/reaction", requireEditor, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      error(res, 400, "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440");
      return;
    }
    const row = cpa.getRegistryRow(id);
    if (!row) {
      error(res, 404, "\u0417\u0430\u043F\u0438\u0441\u044C \u0440\u0435\u0435\u0441\u0442\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      return;
    }
    const existingId = row.reactionDocumentId;
    if (existingId) {
      const existing = await db.getHistoryDocument(existingId);
      if (existing) {
        res.json({
          ok: true,
          existed: true,
          reactionDocumentId: existingId,
          mailStatus: null
        });
        return;
      }
    }
    const reactionId = `rs-reg-${row.id}`;
    const existingById = await db.getHistoryDocument(reactionId);
    if (existingById) {
      cpa.attachReactionToRegistry(row.id, reactionId);
      res.json({
        ok: true,
        existed: true,
        reactionDocumentId: reactionId,
        mailStatus: null
      });
      return;
    }
    const reactionData = {
      ...createEmptyReactionSheet(row.discoveredAt || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)),
      auditType: qrrReactionAuditType(row.foundBy),
      model: row.model,
      vin: row.vin,
      date: row.discoveredAt || createEmptyReactionSheet().date,
      auditorComment: row.description,
      defectCode: "",
      defectLevel: row.defectClass,
      category: row.categoryName,
      categoryGroup: row.categoryGroup,
      workshop: row.workshop
    };
    const historyInput = buildReactionHistoryInput(reactionId, reactionData, "draft");
    await db.upsertHistoryDocument(historyInput);
    cpa.attachReactionToRegistry(row.id, reactionId);
    let mailQueueId = null;
    let mailStatus = null;
    try {
      const queued = await queueReactionEmail(cpa, reactionData, {
        reactionDocumentId: reactionId,
        baseUrl: requestBaseUrl(req)
      });
      mailQueueId = queued.id;
      mailStatus = queued.status;
    } catch (err) {
      console.error("[CPA] registry reaction mail:", err);
    }
    res.status(201).json({
      ok: true,
      existed: false,
      reactionDocumentId: reactionId,
      mailQueueId,
      mailStatus
    });
  });
  app.get("/api/cpa/dashboard", (req, res) => {
    const { from, to } = resolvePeriod(req.query);
    try {
      res.json(cpa.getDashboard(from, to));
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.get("/api/cpa/spc", (req, res) => {
    try {
      res.json(
        cpa.getSpc(
          queryString(req.query.kind),
          queryString(req.query.model),
          queryString(req.query.from),
          queryString(req.query.to)
        )
      );
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.get("/api/cpa/checklists", (req, res) => {
    res.json({
      items: cpa.listChecklistSummaries({
        auditType: queryString(req.query.auditType),
        includeInactive: queryString(req.query.includeInactive) === "1"
      })
    });
  });
  app.get("/api/cpa/checklists/:id", (req, res) => {
    const item = cpa.getChecklist(req.params.id);
    if (!item) {
      error(res, 404, "\u0427\u0435\u043A-\u043B\u0438\u0441\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
      return;
    }
    res.json({ item });
  });
  app.post(
    "/api/cpa/checklists/import",
    requireLead,
    (req, res, next) => upload.single("file")(req, res, next),
    async (req, res) => {
      const file = ensureFile(req, res);
      if (!file) return;
      const auditType = clean3(req.body?.auditType, 64);
      const model = clean3(req.body?.model, 64) || "All";
      if (!CHECKLIST_AUDIT_TYPES.includes(auditType)) {
        error(res, 400, "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0442\u0438\u043F \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0430");
        return;
      }
      if (!CHECKLIST_MODELS.includes(model)) {
        error(res, 400, "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0430");
        return;
      }
      try {
        const parsed = await parseChecklistWorkbook(auditType, file.buffer);
        const name = clean3(req.body?.name, 255) || `${auditType} \xB7 ${model}`;
        const item = cpa.importChecklist({
          auditType,
          model,
          name,
          sourceFile: file.originalname,
          items: parsed.items
        });
        res.status(201).json({ item, sheetName: parsed.sheetName });
      } catch (err) {
        error(res, 400, err.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C \u0447\u0435\u043A-\u043B\u0438\u0441\u0442");
      }
    }
  );
  app.get("/api/cpa/checklist-runs", (req, res) => {
    res.json({
      items: cpa.listChecklistRuns({
        auditType: queryString(req.query.auditType),
        model: queryString(req.query.model),
        status: queryString(req.query.status),
        from: queryString(req.query.from),
        to: queryString(req.query.to),
        q: queryString(req.query.q),
        limit: Number(queryString(req.query.limit)) || 100
      })
    });
  });
  app.post("/api/cpa/checklist-runs", requireEditor, (req, res) => {
    try {
      const checklistId = clean3(req.body?.checklistId, 128);
      if (!checklistId) {
        error(res, 400, "\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D \u0447\u0435\u043A-\u043B\u0438\u0441\u0442");
        return;
      }
      const checklist = cpa.getChecklist(checklistId);
      if (!checklist) {
        error(res, 404, "\u0427\u0435\u043A-\u043B\u0438\u0441\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
        return;
      }
      const model = clean3(req.body?.model, 32) || (checklist.model === "All" ? "" : checklist.model);
      const vin = clean3(req.body?.vin, 64);
      if (!vin) {
        error(res, 400, "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 VIN \u0438\u043B\u0438 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F");
        return;
      }
      if (!model) {
        error(res, 400, "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F");
        return;
      }
      const status = req.body?.status === "completed" ? "completed" : "draft";
      const run = cpa.upsertChecklistRun({
        checklistId,
        model,
        vin,
        auditDate: clean3(req.body?.auditDate, 32) || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
        auditor: clean3(req.body?.auditor, 120),
        status,
        comment: clean3(req.body?.comment, 1e3),
        answers: sanitizeAnswers(req.body?.answers)
      });
      res.status(201).json({ run });
    } catch (err) {
      error(res, 400, err.message);
    }
  });
  app.get("/api/cpa/checklist-runs/:id", (req, res) => {
    const found = cpa.getChecklistRun(req.params.id);
    if (!found) {
      error(res, 404, "\u0417\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E");
      return;
    }
    res.json(found);
  });
  app.put("/api/cpa/checklist-runs/:id", requireEditor, (req, res) => {
    try {
      const existing = cpa.getChecklistRun(req.params.id);
      if (!existing) {
        error(res, 404, "\u0417\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E");
        return;
      }
      const status = req.body?.status === "completed" ? "completed" : "draft";
      const run = cpa.upsertChecklistRun({
        id: req.params.id,
        checklistId: existing.run.checklistId,
        model: clean3(req.body?.model, 32) || existing.run.model,
        vin: clean3(req.body?.vin, 64) || existing.run.vin,
        auditDate: clean3(req.body?.auditDate, 32) || existing.run.auditDate,
        auditor: clean3(req.body?.auditor, 120) || existing.run.auditor,
        status,
        comment: req.body?.comment !== void 0 ? clean3(req.body.comment, 1e3) : existing.run.comment,
        answers: req.body?.answers !== void 0 ? sanitizeAnswers(req.body.answers) : existing.run.answers
      });
      res.json({ run });
    } catch (err) {
      error(res, 400, err.message);
    }
  });
  app.delete("/api/cpa/checklist-runs/:id", requireEditor, (req, res) => {
    res.json({ ok: true, deleted: cpa.deleteChecklistRun(req.params.id) });
  });
  app.post(
    "/api/cpa/measurements/import",
    requireEditor,
    (req, res, next) => upload.single("file")(req, res, next),
    async (req, res) => {
      const file = ensureFile(req, res);
      if (!file) return;
      const type = clean3(req.body?.type, 32).toLowerCase();
      if (type !== "battery" && type !== "velocity") {
        error(res, 400, "\u0422\u0438\u043F \u0437\u0430\u043C\u0435\u0440\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C battery \u0438\u043B\u0438 velocity");
        return;
      }
      try {
        const rows = type === "battery" ? await parseBatteryWorkbook(file.buffer) : await parseVelocityWorkbook(file.buffer);
        const inserted = cpa.insertMeasurements(rows, file.originalname);
        res.json({
          ok: true,
          type,
          parsed: rows.length,
          inserted,
          skipped: rows.length - inserted
        });
      } catch (err) {
        error(res, 400, err.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C \u0444\u0430\u0439\u043B \u0437\u0430\u043C\u0435\u0440\u043E\u0432");
      }
    }
  );
  app.get("/api/cpa/measurements", requireEditor, (req, res) => {
    const kind = queryString(req.query.kind);
    if (kind !== "battery" && kind !== "velocity") {
      error(res, 400, "\u0422\u0438\u043F \u0437\u0430\u043C\u0435\u0440\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C battery \u0438\u043B\u0438 velocity");
      return;
    }
    try {
      res.json({
        items: cpa.listMeasurementRows(
          kind,
          queryString(req.query.model),
          queryString(req.query.from),
          queryString(req.query.to)
        )
      });
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.post("/api/cpa/measurements", requireEditor, (req, res) => {
    const kind = clean3(req.body?.kind, 32).toLowerCase();
    if (kind !== "battery" && kind !== "velocity") {
      error(res, 400, "\u0422\u0438\u043F \u0437\u0430\u043C\u0435\u0440\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C battery \u0438\u043B\u0438 velocity");
      return;
    }
    const auditDate = clean3(req.body?.auditDate, 20);
    if (!isValidIsoDate(auditDate)) {
      error(res, 400, "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0443\u044E \u0434\u0430\u0442\u0443 \u0437\u0430\u043C\u0435\u0440\u0430");
      return;
    }
    const model = clean3(req.body?.model, 32).toUpperCase();
    const vin = clean3(req.body?.vin, 64).toUpperCase();
    if (!model || !vin) {
      error(res, 400, "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u0438 VIN");
      return;
    }
    const auditor = clean3(req.body?.auditor, 120);
    const note = clean3(req.body?.note, 500);
    const rows = [];
    if (kind === "battery") {
      for (const [parameter, unit] of [
        ["voltage", "\u0412"],
        ["leakage", "\u043C\u0410"]
      ]) {
        const raw = req.body?.[parameter];
        if (raw === void 0 || raw === null || raw === "") continue;
        const value = Number(raw);
        if (!Number.isFinite(value)) {
          error(res, 400, `\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C ${parameter} \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0447\u0438\u0441\u043B\u043E\u043C`);
          return;
        }
        rows.push({ kind, parameter, auditDate, model, vin, auditor, value, unit, note, sourceFile: "manual" });
      }
    } else {
      for (const parameter of ["FL", "FR", "RL", "RR"]) {
        const raw = req.body?.[parameter];
        if (raw === void 0 || raw === null || raw === "") continue;
        const value = Number(raw);
        if (!Number.isFinite(value)) {
          error(res, 400, `\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C ${parameter} \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0447\u0438\u0441\u043B\u043E\u043C`);
          return;
        }
        rows.push({ kind, parameter, auditDate, model, vin, auditor, value, unit: "\u043C/\u0441", note, sourceFile: "manual" });
      }
    }
    if (rows.length === 0) {
      error(res, 400, "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C");
      return;
    }
    try {
      const inserted = cpa.insertMeasurements(rows, "manual");
      res.status(201).json({ ok: true, inserted, skipped: rows.length - inserted });
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.get("/api/cpa/reports/period", (req, res) => {
    const { from, to } = resolvePeriod(req.query);
    const dashboard = cpa.getDashboard(from, to);
    const entries = (record) => Object.entries(record).map(([key, count]) => ({ key, count })).sort((a, b) => b.count - a.count || a.key.localeCompare(b.key, "ru"));
    const kind = queryString(req.query.kind);
    const title = kind === "week" ? "\u041D\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442" : kind === "month" ? "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442" : "\u041E\u0442\u0447\u0451\u0442 \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434";
    const report = {
      from,
      to,
      title,
      registry: {
        total: dashboard.totals.total,
        open: dashboard.totals.open,
        closed: dashboard.totals.closed,
        overdue: dashboard.totals.overdue,
        byModel: entries(dashboard.totals.byModel),
        byClass: entries(dashboard.totals.byClass),
        byWorkshop: entries(dashboard.totals.byWorkshop),
        byCategory: entries(dashboard.totals.byCategory)
      },
      audits: dashboard.audits,
      checklists: dashboard.checklists,
      planExecution: dashboard.planExecution
    };
    res.json(report);
  });
  app.get("/api/cpa/mail", requireLead, (_req, res) => {
    res.json(mailSettingsStatus(cpa));
  });
  app.post("/api/cpa/mail/send", requireLead, async (req, res) => {
    const kind = clean3(req.body?.kind, 32);
    const fallback = resolvePeriod({});
    const from = typeof req.body?.from === "string" && isValidIsoDate(req.body.from) ? req.body.from : fallback.to;
    const to = typeof req.body?.to === "string" && isValidIsoDate(req.body.to) ? req.body.to : fallback.to;
    if (from > to) {
      error(res, 400, "\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0435\u0440\u0438\u043E\u0434\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u0430\u0442\u044B \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F");
      return;
    }
    try {
      let result;
      if (kind === "daily") {
        result = await queueDailyReport(cpa, { from, to, baseUrl: requestBaseUrl(req) });
      } else if (kind === "plan") {
        result = queuePlanReport(cpa, { from, to });
      } else {
        error(res, 400, "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0442\u0438\u043F \u0440\u0430\u0441\u0441\u044B\u043B\u043A\u0438");
        return;
      }
      const worker = result.status === "pending" ? await sendPendingMail(cpa) : null;
      res.status(201).json({ ...result, worker });
    } catch (err) {
      error(res, 500, err.message);
    }
  });
  app.post("/api/cpa/mail/requeue/:id", requireLead, async (req, res) => {
    const ok = cpa.resetMail(req.params.id);
    if (!ok) {
      error(res, 404, "\u041F\u0438\u0441\u044C\u043C\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0438\u043B\u0438 \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E");
      return;
    }
    const worker = await sendPendingMail(cpa);
    res.json({ ok: true, worker });
  });
  app.post("/api/cpa/mail/process", requireLead, async (_req, res) => {
    res.json({ ok: true, worker: await sendPendingMail(cpa) });
  });
  app.get("/api/public/share/:token/dashboard", (req, res) => {
    if (!shareTokenIsValid(req.params.token)) {
      error(res, 403, "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0435\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u0430");
      return;
    }
    const { from, to } = resolvePeriod(req.query);
    res.json(cpa.getDashboard(from, to));
  });
  app.get("/api/public/share/:token/spc", (req, res) => {
    if (!shareTokenIsValid(req.params.token)) {
      error(res, 403, "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0435\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u0430");
      return;
    }
    res.json(
      cpa.getSpc(
        queryString(req.query.kind),
        queryString(req.query.model),
        queryString(req.query.from),
        queryString(req.query.to)
      )
    );
  });
}

// src/server/cpa/flow.ts
import crypto4 from "node:crypto";
function combineDescription(defect) {
  const area = (defect.defectArea || "").trim();
  const description = (defect.defectDescription || "").trim();
  if (!area) return description;
  if (!description) return area;
  if (area === description) return area;
  if (area.includes(description)) return area;
  if (description.includes(area)) return description;
  return `${area} \u2014 ${description}`;
}
function zoneOf(defect) {
  return (defect.standardCode || "").trim().slice(0, 1).toUpperCase();
}
function stableReactionId(reportId, defectId) {
  const digest2 = crypto4.createHash("sha1").update(`${reportId}:${defectId}`, "utf8").digest("hex").slice(0, 20);
  return `rs-auto-${digest2}`;
}
async function finalizeReportAutomatically(params) {
  const { db, cpa, input, baseUrl } = params;
  if (input.docType !== "report" || input.status !== "completed") {
    return { processed: false, alreadyFinalized: false, reactions: [] };
  }
  const reportId = input.id;
  if (cpa.isReportFinalized(reportId)) {
    return { processed: false, alreadyFinalized: true, reactions: [] };
  }
  const claimed = cpa.claimReportFinalization(reportId);
  if (!claimed) {
    return { processed: false, alreadyFinalized: true, reactions: [] };
  }
  const report = input.payload;
  if (!report || !Array.isArray(report.defects)) {
    cpa.releaseReportFinalization(reportId);
    return { processed: true, alreadyFinalized: false, reactions: [] };
  }
  const auditType = (report.auditType || "Static CPA").trim() || "Static CPA";
  const foundBy = qrrCodeForReportType(auditType);
  const reactions = [];
  try {
    for (const defect of report.defects) {
      const score = Number(defect.evaluation) || 0;
      if (score < 30 || defect.isGray) continue;
      if (!defect.id) continue;
      const existingReaction = cpa.getAutoReaction(reportId, defect.id);
      if (existingReaction) continue;
      const description = combineDescription(defect);
      const zone = zoneOf(defect);
      const category = classifyDefect(description, zone || void 0);
      const workshop = zone ? getDefaultWorkshopForZone(zone).trim().toLowerCase() : "";
      let registry = cpa.findRegistryBySource(reportId, defect.id);
      if (!registry) {
        registry = cpa.createRegistryRow({
          discoveredAt: report.reviewDate || report.productionDate || input.docDate,
          model: report.model || input.modelCode,
          vin: report.vin || input.vin,
          foundBy,
          description,
          defectClass: scoreToLevel(score),
          workshop,
          responsible: "",
          status: "\u0412 \u0440\u0430\u0431\u043E\u0442\u0435",
          categoryGroup: category.categoryGroup,
          categoryName: category.categoryName,
          sourceDocumentId: reportId,
          sourceDefectId: defect.id
        });
      }
      const reactionId = stableReactionId(reportId, defect.id);
      const reactionData = buildReactionSheetFromDefect(report, defect);
      reactionData.auditType = auditType;
      reactionData.category = category.categoryName;
      reactionData.categoryGroup = category.categoryGroup;
      if (workshop) reactionData.workshop = workshop;
      const reactionInput = buildReactionHistoryInput(reactionId, reactionData, "draft");
      await db.upsertHistoryDocument(reactionInput);
      cpa.attachReactionToRegistry(registry.id, reactionId);
      let mailQueueId = null;
      let mailStatus = null;
      try {
        const queued = await queueReactionEmail(cpa, reactionData, {
          reactionDocumentId: reactionId,
          baseUrl
        });
        mailQueueId = queued.id;
        mailStatus = queued.status;
      } catch (error2) {
        console.error("[CPA] \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u044C:", error2);
      }
      cpa.saveAutoReaction(
        reportId,
        defect.id,
        reactionId,
        registry.id,
        mailQueueId
      );
      reactions.push({
        reactionDocumentId: reactionId,
        defectId: defect.id,
        registryId: registry.id,
        mailQueueId,
        mailStatus
      });
    }
    cpa.incrementFinalizationReactionCount(reportId, reactions.length);
    return { processed: true, alreadyFinalized: false, reactions };
  } catch (error2) {
    cpa.releaseReportFinalization(reportId);
    throw error2;
  }
}

// src/server/cpa/scheduler.ts
var REPORT_TIMEZONE3 = process.env.CPA_REPORT_TIMEZONE?.trim() || "Europe/Moscow";
function envFlag2(name, fallback = false) {
  const raw = process.env[name]?.trim().toLowerCase();
  if (!raw) return fallback;
  return raw === "1" || raw === "true" || raw === "yes" || raw === "on";
}
function localDate(date = /* @__PURE__ */ new Date(), timeZone = REPORT_TIMEZONE3) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(date);
    const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${map.year}-${map.month}-${map.day}`;
  } catch {
    return date.toISOString().slice(0, 10);
  }
}
function localTime(date = /* @__PURE__ */ new Date(), timeZone = REPORT_TIMEZONE3) {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(date);
    const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${map.hour}:${map.minute}`;
  } catch {
    return date.toISOString().slice(11, 16);
  }
}
function previousDate(isoDate) {
  const date = /* @__PURE__ */ new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}
async function runSchedulerTick(store) {
  const now = /* @__PURE__ */ new Date();
  const today = localDate(now);
  const time = localTime(now);
  const reportDate = previousDate(today);
  const jobs = [
    {
      job: "daily_report",
      enabled: envFlag2("CPA_DAILY_REPORT_ENABLED", false),
      at: process.env.CPA_DAILY_REPORT_TIME?.trim() || "08:00",
      queue: () => queueDailyReport(store, { from: reportDate, to: reportDate })
    },
    {
      job: "plan_report",
      enabled: envFlag2("CPA_PLAN_REPORT_ENABLED", false),
      at: process.env.CPA_PLAN_REPORT_TIME?.trim() || "08:10",
      queue: () => queuePlanReport(store, { from: reportDate, to: reportDate })
    }
  ];
  for (const item of jobs) {
    if (!item.enabled) continue;
    if (!/^\d{2}:\d{2}$/.test(item.at) || time < item.at) continue;
    if (store.getScheduledRun(item.job, today)) continue;
    try {
      const result = await item.queue();
      store.markScheduledRun(item.job, today, result.status, result.lastError || "");
    } catch (error2) {
      store.markScheduledRun(item.job, today, "error", error2?.message || String(error2));
      console.error(`[CPA scheduler] ${item.job}:`, error2);
    }
  }
}
var timerScheduler = null;
var timerMail = null;
var tickRunning = false;
function startCpaScheduler(store) {
  const check = async () => {
    if (tickRunning) return;
    tickRunning = true;
    try {
      await runSchedulerTick(store);
    } catch (error2) {
      console.error("[CPA scheduler] tick failed:", error2);
    } finally {
      tickRunning = false;
    }
  };
  const mailTick = async () => {
    try {
      if (smtpConfigured()) await sendPendingMail(store);
    } catch (error2) {
      console.error("[CPA mail worker] failed:", error2);
    }
  };
  void check();
  timerScheduler = setInterval(() => void check(), 3e4);
  timerMail = setInterval(() => void mailTick(), 2e4);
  console.log(
    `[CPA scheduler] \u0437\u0430\u043F\u0443\u0449\u0435\u043D. \u0427\u0430\u0441\u043E\u0432\u043E\u0439 \u043F\u043E\u044F\u0441: ${REPORT_TIMEZONE3}. SMTP: ${smtpConfigured() ? "\u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D" : "\u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D"}.`
  );
  return () => {
    if (timerScheduler) clearInterval(timerScheduler);
    if (timerMail) clearInterval(timerMail);
  };
}

// server.ts
function envFirst(...names) {
  for (const name of names) {
    const value = process.env[name]?.trim();
    if (value) return value;
  }
  return "";
}
function mysqlConfigFromEnv() {
  const host = envFirst("NOTES_HOST");
  const database = envFirst("NOTES_NAME");
  const user = envFirst("NOTES_USER");
  const missing = [
    !host && "NOTES_HOST",
    !database && "NOTES_NAME",
    !user && "NOTES_USER"
  ].filter(Boolean);
  if (missing.length > 0) {
    throw new Error(
      `AGM CPA \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0441 MySQL. \u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432 .env: ${missing.join(", ")} `
    );
  }
  const port = Number(envFirst("NOTES_PORT") || 3306);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("NOTES_PORT \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0446\u0435\u043B\u044B\u043C \u0447\u0438\u0441\u043B\u043E\u043C 1..65535");
  }
  return {
    host,
    port,
    user,
    password: process.env.NOTES_PASSWORD || "",
    ...process.env.NOTES_SSL_CA && { ssl: { ca: fs5.readFileSync(process.env.NOTES_SSL_CA, "utf8") } },
    ...process.env.NOTES_SERVER_PUBLIC_KEY && { serverPublicKey: fs5.readFileSync(process.env.NOTES_SERVER_PUBLIC_KEY, "utf8") },
    database
  };
}
async function initDatabase(config) {
  return createAutoCarsDb(config);
}
async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", "loopback");
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });
  app.use(express.json({ limit: "32mb" }));
  app.use(express.urlencoded({ extended: false, limit: "4mb" }));
  registerAuthRoutes(app);
  installAuthGate(app);
  const mysqlConfig = mysqlConfigFromEnv();
  const db = await initDatabase(mysqlConfig);
  const cpa = new CpaStore(mysqlConfig);
  registerCpaRoutes(app, { db, cpa });
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, database: db.engine, cpa: true });
  });
  app.get("/api/public/config", (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const mbsBase = (process.env.CPA_MBS_URL?.trim() || "").replace(/\/+$/, "");
    res.json({
      mbsBaseUrl: mbsBase,
      mbsServicesUrl: process.env.CPA_MBS_SERVICES_URL?.trim() || `${mbsBase}/services`,
      mbsHomeUrl: process.env.CPA_MBS_HOME_URL?.trim() || "/",
      headerTitle: process.env.CPA_HEADER_TITLE?.trim() || "MBS CPA"
    });
  });
  app.get("/api/history", async (req, res) => {
    try {
      const q = typeof req.query.q === "string" ? req.query.q : void 0;
      const rawStatus = typeof req.query.status === "string" ? req.query.status : void 0;
      const rawDocType = typeof req.query.docType === "string" ? req.query.docType : void 0;
      const status = rawStatus === "draft" || rawStatus === "completed" ? rawStatus : void 0;
      const docType = rawDocType === "reaction" || rawDocType === "report" || rawDocType === "shift_plan" ? rawDocType : void 0;
      const items = await db.listHistoryDocuments({ q, status, docType });
      res.json({ items });
    } catch {
      res.status(500).json({ error: "Failed to load document history" });
    }
  });
  app.get("/api/history/:id", async (req, res) => {
    try {
      const id = String(req.params.id || "").trim();
      if (!id) {
        res.status(400).json({ error: "Missing document id" });
        return;
      }
      const item = await db.getHistoryDocument(id);
      if (!item) {
        res.status(404).json({ error: "Document not found" });
        return;
      }
      res.json({ item });
    } catch {
      res.status(500).json({ error: "Failed to load document" });
    }
  });
  app.post("/api/history", requireEditor, async (req, res) => {
    try {
      const cleaned = sanitizeHistoryUpsertBody(req.body);
      if (!cleaned) {
        res.status(400).json({ error: "Invalid history payload" });
        return;
      }
      const item = await db.upsertHistoryDocument(cleaned);
      if (cleaned.docType === "report" && cleaned.status === "completed") {
        try {
          const auto = await finalizeReportAutomatically({
            db,
            cpa,
            input: cleaned,
            baseUrl: (process.env.CPA_PUBLIC_URL?.trim().replace(/\/+$/, "") || `${req.protocol}://${req.get("host")}`) + "/cpa"
          });
          res.status(201).json({ item, autoReactions: auto.reactions });
          return;
        } catch (finalizeError) {
          console.error("[CPA] auto-reaction finalization failed:", finalizeError);
        }
      }
      res.status(201).json({ item });
    } catch {
      res.status(500).json({ error: "Failed to save document history" });
    }
  });
  app.delete("/api/history/:id", requireEditor, async (req, res) => {
    try {
      const id = String(req.params.id || "").trim();
      if (!id) {
        res.status(400).json({ error: "Missing document id" });
        return;
      }
      const deleted = await db.deleteHistoryDocument(id);
      res.json({ ok: true, deleted });
    } catch {
      res.status(500).json({ error: "Failed to delete document" });
    }
  });
  app.get("/api/catalog/custom", async (_req, res) => {
    try {
      const [items, deletedCodes] = await Promise.all([
        db.listCustomDefects(),
        db.listDeletedCatalogCodes()
      ]);
      res.json({ items, deletedCodes });
    } catch {
      res.status(500).json({ error: "Failed to read custom catalog" });
    }
  });
  app.post("/api/catalog/custom", requireLead, async (req, res) => {
    try {
      const body = req.body;
      if (!body || typeof body.code !== "string" || !body.code.trim() || typeof body.title !== "string" || !body.title.trim() || typeof body.zone !== "string" || !Array.isArray(body.scores) || body.scores.length === 0) {
        res.status(400).json({ error: "Invalid defect payload" });
        return;
      }
      const saved = await db.upsertCustomDefect({
        code: body.code,
        zone: body.zone,
        category: typeof body.category === "string" ? body.category : "General",
        categoryRu: typeof body.categoryRu === "string" ? body.categoryRu : "\u041E\u0431\u0449\u0435\u0435",
        title: body.title,
        scores: body.scores.map(Number).filter((n) => Number.isFinite(n)),
        hints: Array.isArray(body.hints) ? body.hints.filter((h) => typeof h === "string") : [],
        isCustom: true
      });
      res.status(201).json({ item: saved });
    } catch {
      res.status(500).json({ error: "Failed to save custom defect" });
    }
  });
  app.delete("/api/catalog/custom/:code", requireLead, async (req, res) => {
    try {
      const code = String(req.params.code || "").trim();
      if (!code) {
        res.status(400).json({ error: "Missing code" });
        return;
      }
      const hideBase = req.query.hideBase === "1" || req.query.hideBase === "true";
      const deleted = await db.deleteCustomDefect(code, hideBase);
      res.json({ ok: true, deleted });
    } catch {
      res.status(500).json({ error: "Failed to delete custom defect" });
    }
  });
  app.get("/api/shift-plans", async (_req, res) => {
    try {
      res.json({ plans: await db.listShiftPlans() });
    } catch {
      res.status(500).json({ error: "Failed to load shift plans" });
    }
  });
  app.get("/api/shift-plans/:id", async (req, res) => {
    try {
      const plan = await db.getShiftPlan(String(req.params.id || ""));
      if (!plan) {
        res.status(404).json({ error: "Shift plan not found" });
        return;
      }
      res.json({ plan });
    } catch {
      res.status(500).json({ error: "Failed to load shift plan" });
    }
  });
  app.post("/api/shift-plans", requireEditor, async (req, res) => {
    try {
      const cleaned = sanitizeShiftPlanPayload(req.body);
      if (!cleaned) {
        res.status(400).json({ error: "Invalid shift plan payload" });
        return;
      }
      const result = await db.upsertShiftPlan(cleaned);
      res.status(201).json(result);
    } catch {
      res.status(500).json({ error: "Failed to save shift plan" });
    }
  });
  app.delete("/api/shift-plans/:id", requireEditor, async (req, res) => {
    try {
      const deleted = await db.deleteShiftPlan(String(req.params.id || ""));
      res.json({ ok: true, deleted });
    } catch {
      res.status(500).json({ error: "Failed to delete shift plan" });
    }
  });
  app.get("/api/settings/api-keys", requireLead, async (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const items = await db.listApiKeys();
      res.json({ items, engine: db.engine });
    } catch {
      res.status(500).json({ error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u043A\u043B\u044E\u0447\u0435\u0439" });
    }
  });
  app.post("/api/settings/api-keys", requireLead, async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const parsed = sanitizeApiKeyCreatePayload(req.body);
      if (!parsed.ok) {
        res.status(400).json({ error: parsed.error });
        return;
      }
      const created = await db.createApiKey(parsed.data);
      res.status(201).json(created);
    } catch {
      res.status(500).json({ error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C API-\u043A\u043B\u044E\u0447" });
    }
  });
  app.delete("/api/settings/api-keys/:id", requireLead, async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const id = String(req.params.id || "").trim();
      if (!/^key_[a-f0-9]{16}$/i.test(id)) {
        res.status(400).json({ error: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043B\u044E\u0447\u0430" });
        return;
      }
      const deleted = await db.deleteApiKey(id);
      if (!deleted) {
        res.status(404).json({ error: "\u041A\u043B\u044E\u0447 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
        return;
      }
      res.json({ ok: true, deleted: true });
    } catch {
      res.status(500).json({ error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C API-\u043A\u043B\u044E\u0447" });
    }
  });
  app.get("/api/integration/verify", async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const rawKey = extractApiKeyFromHeaders(req.headers);
      if (!rawKey) {
        res.status(401).json({ ok: false, error: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A X-API-Key" });
        return;
      }
      const verified = await db.verifyAndTouchApiKey(rawKey);
      if (!verified) {
        res.status(401).json({ ok: false, error: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0434\u043E\u0441\u0442\u0443\u043F\u0430" });
        return;
      }
      const docs = await db.listHistoryDocuments();
      res.json({
        ok: true,
        keyId: verified.id,
        keyName: verified.name,
        scope: verified.scope,
        engine: db.engine,
        documentsCount: docs.length
      });
    } catch {
      res.status(500).json({ ok: false, error: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043A\u043B\u044E\u0447\u0430" });
    }
  });
  app.get("/api/integration/export", async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const rawKey = extractApiKeyFromHeaders(req.headers);
      if (!rawKey) {
        res.status(401).json({ error: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A X-API-Key" });
        return;
      }
      const verified = await db.verifyAndTouchApiKey(rawKey);
      if (!verified) {
        res.status(401).json({ error: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0434\u043E\u0441\u0442\u0443\u043F\u0430" });
        return;
      }
      const rawStatus = typeof req.query.status === "string" ? req.query.status : "completed";
      const statusFilter = rawStatus === "all" ? void 0 : rawStatus === "draft" ? "draft" : "completed";
      const rawDocType = typeof req.query.docType === "string" ? req.query.docType : void 0;
      const docTypeFilter = rawDocType === "reaction" || rawDocType === "report" || rawDocType === "shift_plan" ? rawDocType : void 0;
      const [documents, defects, shiftPlans] = await Promise.all([
        db.listHistoryDocuments({ status: statusFilter, docType: docTypeFilter }),
        db.listAllNormalizedDefects({ status: statusFilter }),
        db.listShiftPlans()
      ]);
      res.json({
        exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
        engine: db.engine,
        keyName: verified.name,
        scope: verified.scope,
        documentsCount: documents.length,
        defectsCount: defects.length,
        shiftPlansCount: shiftPlans.length,
        documents,
        defects,
        shiftPlans
      });
    } catch {
      res.status(500).json({ error: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445" });
    }
  });
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API-\u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D" });
  });
  app.use((err, req, res, next) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    const error2 = err;
    const status = error2.code === "LIMIT_FILE_SIZE" ? 413 : Number(error2.status || error2.statusCode) || 500;
    if (req.path.startsWith("/api/")) {
      if (status >= 500) console.error("[CPA API]", err);
      res.status(status).json({
        error: error2.code === "LIMIT_FILE_SIZE" ? "\u0424\u0430\u0439\u043B \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 (30 \u041C\u0411)" : error2.message || "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430"
      });
      return;
    }
    next(err);
  });
  const listener = app.listen(0, "127.0.0.1", () => {
    parentPort.postMessage({ port: listener.address().port });
  });
  listener.on("error", (error2) => {
    throw error2;
  });
  startCpaScheduler(cpa);
}
startServer().catch((error2) => {
  console.error("[MBS CPA]", error2.message);
  process.exit(1);
});
/*! Bundled license information:

media-typer/index.js:
  (*!
   * media-typer
   * Copyright(c) 2014 Douglas Christopher Wilson
   * MIT Licensed
   *)

mime-db/index.js:
  (*!
   * mime-db
   * Copyright(c) 2014 Jonathan Ong
   * Copyright(c) 2015-2022 Douglas Christopher Wilson
   * MIT Licensed
   *)

mime-types/index.js:
  (*!
   * mime-types
   * Copyright(c) 2014 Jonathan Ong
   * Copyright(c) 2015 Douglas Christopher Wilson
   * MIT Licensed
   *)

type-is/index.js:
  (*!
   * type-is
   * Copyright(c) 2014 Jonathan Ong
   * Copyright(c) 2014-2015 Douglas Christopher Wilson
   * MIT Licensed
   *)
*/
