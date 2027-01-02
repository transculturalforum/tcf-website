// The site's icons: Phosphor, duotone for pictures. Faith symbols and logos live elsewhere.
import { createElement } from "react";
import {
  RecordIcon,
  MoonIcon,
  PaletteIcon,
  SunIcon,
  TagIcon,
  HandHeartIcon,
  MonitorIcon,
  SealCheckIcon,
  ChatCircleIcon,
  ScalesIcon,
  UsersIcon,
  MapPinIcon,
  TranslateIcon,
  PersonArmsSpreadIcon,
  PackageIcon,
  CubeIcon,
  FilesIcon,
  FileTextIcon,
  TreeStructureIcon,
  DiamondIcon,
  GlobeIcon,
  HammerIcon,
  HandshakeIcon,
  ImagesIcon,
  GaugeIcon,
  SignInIcon,
  EnvelopeOpenIcon,
  ChatIcon,
  CursorClickIcon,
  NetworkIcon,
  PencilLineIcon,
  PuzzlePieceIcon,
  RocketIcon,
  RulerIcon,
  ScissorsIcon,
  MagnifyingGlassIcon,
  PaperPlaneTiltIcon,
  ShieldCheckIcon,
  ShapesIcon,
  SparkleIcon,
  ThumbsUpIcon,
  UserCheckIcon,
  EyeIcon,
  DatabaseIcon,
  ImageIcon,
  DeviceMobileIcon,
  LockIcon,
  CalendarDotsIcon,
  ShareNetworkIcon,
  MicrophoneIcon,
  NewspaperIcon,
  LightbulbIcon,
  ChatsIcon,
  CompassIcon,
  HandIcon,
  EnvelopeIcon,
  BankIcon,
  SquaresFourIcon,
  AirplaneTiltIcon,
  PathIcon,
  BoatIcon,
  SlidersHorizontalIcon,
  TableIcon,
  ForkKnifeIcon,
  CubeFocusIcon,
  GraduationCapIcon,
  StackIcon,
  MapTrifoldIcon,
  LightningIcon,
  RobotIcon,
  DownloadSimpleIcon,
  PlayIcon,
  CheckIcon,
  ChecksIcon,
  XIcon,
  ListIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  CaretRightIcon,
  CaretDownIcon,
  ArrowsLeftRightIcon,
  ArrowSquareOutIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon as Phosphor, IconProps, IconWeight } from "@phosphor-icons/react";

const icon = (Shape: Phosphor, weight: IconWeight) => (props: IconProps) =>
  createElement(Shape, { weight, size: 24, "aria-hidden": true, ...props });

export type Icon = ReturnType<typeof icon>;

export const CircleDot = icon(RecordIcon, "duotone");
export const Moon = icon(MoonIcon, "duotone");
export const Palette = icon(PaletteIcon, "duotone");
export const Sun = icon(SunIcon, "duotone");
export const Tags = icon(TagIcon, "duotone");
export const HeartHandshake = icon(HandHeartIcon, "duotone");
export const Monitor = icon(MonitorIcon, "duotone");
export const BadgeCheck = icon(SealCheckIcon, "duotone");
export const MessageCircle = icon(ChatCircleIcon, "duotone");
export const Scale = icon(ScalesIcon, "duotone");
export const Users = icon(UsersIcon, "duotone");
export const Accessibility = icon(PersonArmsSpreadIcon, "duotone");
export const Box = icon(PackageIcon, "duotone");
export const Boxes = icon(CubeIcon, "duotone");
export const Files = icon(FilesIcon, "duotone");
export const FileText = icon(FileTextIcon, "duotone");
export const FolderTree = icon(TreeStructureIcon, "duotone");
export const Gem = icon(DiamondIcon, "duotone");
export const Globe = icon(GlobeIcon, "duotone");
export const Hammer = icon(HammerIcon, "duotone");
export const Handshake = icon(HandshakeIcon, "duotone");
export const Images = icon(ImagesIcon, "duotone");
export const LayoutDashboard = icon(GaugeIcon, "duotone");
export const LogIn = icon(SignInIcon, "duotone");
export const MailCheck = icon(EnvelopeOpenIcon, "duotone");
export const MessageSquare = icon(ChatIcon, "duotone");
export const MousePointerClick = icon(CursorClickIcon, "duotone");
export const Network = icon(NetworkIcon, "duotone");
export const PenLine = icon(PencilLineIcon, "duotone");
export const Puzzle = icon(PuzzlePieceIcon, "duotone");
export const Rocket = icon(RocketIcon, "duotone");
export const Ruler = icon(RulerIcon, "duotone");
export const Scissors = icon(ScissorsIcon, "duotone");
export const Search = icon(MagnifyingGlassIcon, "duotone");
export const Send = icon(PaperPlaneTiltIcon, "duotone");
export const ShieldCheck = icon(ShieldCheckIcon, "duotone");
export const Shapes = icon(ShapesIcon, "duotone");
export const Sparkles = icon(SparkleIcon, "duotone");
export const ThumbsUp = icon(ThumbsUpIcon, "duotone");
export const UserCheck = icon(UserCheckIcon, "duotone");
export const Eye = icon(EyeIcon, "duotone");
export const Database = icon(DatabaseIcon, "duotone");
export const Image = icon(ImageIcon, "duotone");
export const Smartphone = icon(DeviceMobileIcon, "duotone");
export const Lock = icon(LockIcon, "duotone");
export const CalendarDays = icon(CalendarDotsIcon, "duotone");
export const Share2 = icon(ShareNetworkIcon, "duotone");
export const Mic = icon(MicrophoneIcon, "duotone");
export const Newspaper = icon(NewspaperIcon, "duotone");
export const Lightbulb = icon(LightbulbIcon, "duotone");
export const MessagesSquare = icon(ChatsIcon, "duotone");
export const Compass = icon(CompassIcon, "duotone");
export const Hand = icon(HandIcon, "duotone");
export const Mail = icon(EnvelopeIcon, "duotone");
export const Landmark = icon(BankIcon, "duotone");
export const LayoutGrid = icon(SquaresFourIcon, "duotone");
export const Plane = icon(AirplaneTiltIcon, "duotone");
export const Route = icon(PathIcon, "duotone");
export const Ship = icon(BoatIcon, "duotone");
export const SlidersHorizontal = icon(SlidersHorizontalIcon, "duotone");
export const Table2 = icon(TableIcon, "duotone");
export const Utensils = icon(ForkKnifeIcon, "duotone");
export const Blocks = icon(CubeFocusIcon, "duotone");
export const GraduationCap = icon(GraduationCapIcon, "duotone");
export const Layers = icon(StackIcon, "duotone");
export const Map = icon(MapTrifoldIcon, "duotone");
export const Zap = icon(LightningIcon, "duotone");
export const Bot = icon(RobotIcon, "duotone");
export const Download = icon(DownloadSimpleIcon, "duotone");
export const Play = icon(PlayIcon, "duotone");
export const Check = icon(CheckIcon, "regular");
export const CheckCheck = icon(ChecksIcon, "regular");
export const X = icon(XIcon, "regular");
export const Menu = icon(ListIcon, "regular");
export const ArrowRight = icon(ArrowRightIcon, "regular");
export const ArrowLeft = icon(ArrowLeftIcon, "regular");
export const ChevronRight = icon(CaretRightIcon, "regular");
export const ChevronDown = icon(CaretDownIcon, "regular");
export const SearchIcon = icon(MagnifyingGlassIcon, "regular");
export const ArrowLeftRight = icon(ArrowsLeftRightIcon, "regular");
export const ExternalLink = icon(ArrowSquareOutIcon, "regular");
export const MapPin = icon(MapPinIcon, "duotone");
export const Languages = icon(TranslateIcon, "duotone");
