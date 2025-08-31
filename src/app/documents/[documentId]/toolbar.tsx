"use client"

import { DropdownMenuItem, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/store/use-editor-store";
import { HighlighterIcon, BoldIcon, ItalicIcon, ListTodoIcon, LucideIcon, MessageSquarePlusIcon, PrinterIcon, Redo2Icon, RemoveFormattingIcon, SpellCheckIcon, Underline, Undo2Icon, ChevronDownIcon, Link2Icon, ImageIcon, UploadIcon, AlignLeftIcon, AlignCenter, AlignRightIcon, AlignJustifyIcon, ListIcon, ListOrderedIcon, MinusIcon, PlusIcon, ListCollapseIcon } from "lucide-react";
import {type Level} from "@tiptap/extension-heading";
import {type ColorResult,SketchPicker} from 'react-color';
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const LineHeightButton=()=>{
    const {editor} = useEditorStore();
    const lineHeights = [
        {label:"Default",  value:"normal"},
        {label:"Single",  value:"1"},
        {label:"1.15",  value:"1.15"},
        {label:"1.5",  value:"1.5"},
        {label:"Double",  value:"2"},
    ]    

    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <ListCollapseIcon className="size-4"/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-1 flex flex-col gap-y-1" >
                {lineHeights.map(({label,value})=>(
                    <button key={value} onClick={()=>editor?.chain().focus().setLineHeight(value).run()}
                    className={cn("flex items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",editor?.getAttributes("paragraph").lineHeight===value && "bg-neutral-200/80")}>
                        <span className="text-sm">{label}</span>
                    </button>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const FontSizeButton=()=>{
    const {editor} = useEditorStore(); 
    const currentFontSize = editor?.getAttributes("textStyle").fontSize? editor?.getAttributes("textStyle").fontSize.replace("px",""):'16';
    const [fontSize,setFontSize] = useState(currentFontSize)
    const [inputValue,setInputValue] = useState(fontSize);
    const [isEditing,setIsEditing] = useState(false);
    const updateFontSize = (newSize:string) => {
        const size=parseInt(newSize);
        if(!isNaN(size) && size>0){
            editor?.chain().focus().setFontSize(`${size}px`).run()
            setInputValue(newSize)
            setFontSize(newSize)
            setIsEditing(false);
            
        }
    }

    const handleInputChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setInputValue(e.target.value);
    }
    const handleInputBlur=()=>{
        updateFontSize(inputValue)
    }
    const handleKeyDown = (e:React.KeyboardEvent<HTMLInputElement>)=>{
        if (e.key ==="Enter"){
            e.preventDefault();
            updateFontSize(inputValue)
            editor?.commands.focus();
        }
    } 
    const increment= () =>{
        const newSize = parseInt(fontSize)+1;
        updateFontSize(newSize.toString())
    }
    const decrement= () =>{
        const newSize = parseInt(fontSize)-1;
        if(newSize>0){
            updateFontSize(newSize.toString())
        }
    }

    return(
        <div className="flex items-center gap-x-0.5">
            <button onClick={decrement} className={"h-7 w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80"}>
                <MinusIcon className="size-4"/>
            </button>
            {isEditing?(
                <input type="text" value={inputValue} onChange={handleInputChange} onBlur={handleInputBlur} onKeyDown={handleKeyDown}
                className="h-7 w-10 text-center text-sm border border-neutral-400 rounded-sm bg-transparent focus:outline-none focus:ring-0"/>
                ):
                <button onClick={()=>{setIsEditing(true); setFontSize(currentFontSize)}} 
                className={"h-7 w-10 text-center text-sm border border-neutral-400 rounded-sm bg-transparent cursor-text"}>
                    {currentFontSize}
                </button>
            }
            <button onClick={increment} className={"h-7 w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80"}>
                <PlusIcon className="size-4"/>
            </button>
        </div>
    )
}

const ListButton=()=>{
    const {editor} = useEditorStore();
    const lists = [
        {
            label:"Bullet List",
            icon:ListIcon,
            isActive:()=>editor?.isActive("bulletList"),
            onclick:()=>editor?.chain().focus().toggleBulletList().run()
        },{
            label:"Ordered List",
            icon:ListOrderedIcon,
            isActive:()=>editor?.isActive("orderedList"),
            onclick:()=>editor?.chain().focus().toggleOrderedList().run()
        }
    ]    

    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <ListIcon className="size-4"/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-1 flex flex-col gap-y-1" >
                {lists.map(({label,icon:Icon, onclick,isActive})=>(
                    <button key={label} onClick={onclick}
                    className={cn("flex items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",isActive() && "bg-neutral-200/80")}>
                        <Icon className="size-4 " />
                        <span className="text-sm">{label}</span>
                    </button>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const AlignButton=()=>{
    const {editor} = useEditorStore();
    const alignments = [
        {
            label:"Align Left",
            value:"left",
            icon:AlignLeftIcon
        },{
            label:"Align Center",
            value:"center",
            icon:AlignCenter
        },{
            label:"Align Right",
            value:"right",
            icon:AlignRightIcon
        },{
            label:"Align Justify",
            value:"justify",
            icon:AlignJustifyIcon
        }
    ]    

    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <AlignLeftIcon className="size-4"/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-1 flex flex-col gap-y-1" >
                {alignments.map(({label,value,icon:Icon})=>(
                    <button key={value} onClick={()=>editor?.chain().focus().setTextAlign(value).run()}
                    className={cn("flex items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",editor?.isActive({textAlign:value}) && "bg-neutral-200/80")}>
                        <Icon className="size-4 " />
                        <span className="text-sm">{label}</span>
                    </button>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


const ImageButton=()=>{ 
    const {editor} = useEditorStore();
    const [isDialogOpen,setIsDilogOpen] = useState(false)
    const [imageUrl,setImageUrl] = useState("")
    const onChange = (src:string) => { editor?.chain().focus().setImage({src}).run();}   
    const onUpload=()=>{
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e) =>{
            const file = (e.target as HTMLInputElement).files?.[0];
            if(file){
                const imageUrl=URL.createObjectURL(file);
                onChange(imageUrl)
            }
        }
        input.click()
    }

    const handleImageUrlSubmit=()=>{
        if(imageUrl){
            onChange(imageUrl);
            setImageUrl('');
            setIsDilogOpen(false);
        }
    }

    return(
        <>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <ImageIcon className="size-4"/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent >
                <DropdownMenuItem onClick={onUpload}>
                    <UploadIcon className="size-4 mr-2 "/>
                    Upload
                </DropdownMenuItem>
                <DropdownMenuItem onClick={()=>setIsDilogOpen(true)}>
                    <UploadIcon className="size-4 mr-2 "/>
                    Paste Image Url
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <Dialog open={isDialogOpen} onOpenChange={setIsDilogOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Inset Image URL</DialogTitle>
                </DialogHeader>
                <Input placeholder="Insrt Image Url" value={imageUrl} onChange={(e)=>setImageUrl(e.target.value)} onKeyDown={(e)=>{if(e.key==="Enter") handleImageUrlSubmit();}}/>
                <DialogFooter>
                    <Button onClick={handleImageUrlSubmit}>
                        Insert
                    </Button>
                </DialogFooter> 
            </DialogContent>
        </Dialog>
        </>
    )
}

const LinkButton=()=>{ 
    const {editor} = useEditorStore();
    const [value,setValue] = useState(editor?.getAttributes("link").href||"")
    const onchange = (href:string) => {
        editor?.chain().focus().extendMarkRange("link").setLink({href}).run();
        setValue("");
    }   
    return(
        <DropdownMenu onOpenChange={(open)=>{if(open) setValue(editor?.getAttributes("link").href||"")}}>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <Link2Icon className="size-4"/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-2.5 flex items-center gap-x-2">
                <Input placeholder="Paste Link" value={value} onChange={(e)=>setValue(e.target.value)}/>
                <Button onClick={()=>onchange(value)}>Apply</Button>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const HighlightColorButton=()=>{
    const {editor} = useEditorStore();
    const value = editor?.getAttributes("highlight").color || "#FFFFFF" ;
    const onchange= (color:ColorResult) =>{
        editor?.chain().focus().setHighlight({color:color.hex}).run();
    }
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <HighlighterIcon className="size-4"/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-0">
                <SketchPicker color={value} onChange={onchange}/>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const TextColorButton=()=>{
    const {editor} = useEditorStore();
    const value = editor?.getAttributes("textStyle").color || "#000000";
    const onchange= (color:ColorResult) =>{
        editor?.chain().focus().setColor(color.hex).run();
    }
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <span className="text-xs">A</span>
                    <div className="h-0.5 w-full" style={{backgroundColor:value}}/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-2.5">
                <SketchPicker color={value} onChange={onchange}/>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const HeadingLevelButton = () => {
    const {editor} = useEditorStore();
    const headings = [
        {label:"Normal text",value:0,fontSize:"16px"},
        {label:"Heading 1",value:1,fontSize:"32px"},
        {label:"Heading 2",value:2,fontSize:"24px"},
        {label:"Heading 3",value:3,fontSize:"20px"},
        {label:"Heading 4",value:4,fontSize:"18px"},
        {label:"Heading 5",value:5,fontSize:"16px"}
    ];  
    const getCurrentHeading=()=>{
        for(let level = 1 ;level<=5;level++){
            if(editor?.isActive("heading",{level})) return `Heading ${level}`
        }
        return "Normal text"
    }
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 min-w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <span className="truncate">
                        {getCurrentHeading()}
                    </span>
                    <ChevronDownIcon className="ml-2 size-4 shrink-0 "/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-1 flex flex-col gap-y-1">
                {headings.map(({label,value,fontSize})=>(
                    <button onClick={()=>{
                        if(value ===0) editor?.chain().setParagraph().run(); 
                        else editor?.chain().focus().toggleHeading({level:value as Level}).run()}} key={value} 
                    className={cn("flex items-end gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80 ",(value==0 &&!editor?.isActive("heading")) || editor?.isActive("heading",{level:value}) && "bg-neutral-200/80")} style={{fontSize}}>
                        <span>{label}</span>
                    </button>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const FontFamilyButton=()=>{
    const {editor} = useEditorStore();
    const fonts = [{label:"Arial",value:"Arial"},{label:"Times New Roman",value:"Times New Roman"},{label:"Georgia",value:"Georgia"},{label:"Verdana",value:"Verdana"}]
    return(
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={"h-7 w-[120px] shrink-0 flex items-center justify-between rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"}>
                    <span className="truncate">
                        {editor?.getAttributes("textStyle").fontFamily||"Arial"}
                    </span>
                    <ChevronDownIcon className="ml-2 size-4 shrink-0 "/>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-1 flex flex-col gap-y-1">
                {fonts.map(({label,value})=>(
                    <button onClick={()=>{editor?.chain().focus().setFontFamily(value).run()}} key={value} className={cn("flex items-end gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80 ",editor?.getAttributes("textStyle").fontFamily===value&& "bg-neutral-200/80")} style={{fontFamily:value}}>
                        <span>{label}</span>
                    </button>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

interface Toolbarbuttonprops{onclick?:()=>void;isActive?:boolean;icon:LucideIcon};

const Toolbarbutton=({onclick,isActive,icon:Icon}:Toolbarbuttonprops)=>{
    return(
        <button onClick={onclick} className={cn("text-sm h-7 min-w-7 flex items-center justify-center rounded-sm hover:bg-neutral-200/80",isActive && "bg-neutral-200/80")}>
            <Icon className="size-4"/>
        </button>
    )
}

export const Toolbar=()=>{
    const {editor} = useEditorStore();
    const sections:
    {
        label:string;
        icon:LucideIcon;
        onclick:()=>void;
        isActive?:boolean
    }[][] =[[{
        label:"Undo",
        icon:Undo2Icon,
        onclick:()=>editor?.chain().focus().undo().run(),
        },{
        label:"Redo",
        icon:Redo2Icon,
        onclick:()=>editor?.chain().focus().redo().run(),
        },{
        label:"Print",
        icon:PrinterIcon,
        onclick:()=>window.print(),
        },{
        label:"Spell Check",
        icon:SpellCheckIcon,
        onclick:()=>{
            const current = editor?.view.dom.getAttribute("spellcheck");
            editor?.view.dom.setAttribute("spellcheck",current==="false"?"true":"false")
        },
        }
    ],[
        {
            label:"Bold",
            icon:BoldIcon,
            isActive:editor?.isActive("bold"),
            onclick:()=>editor?.chain().focus().toggleBold().run()
        },{
            label:"Italic",
            icon:ItalicIcon,
            isActive:editor?.isActive("italic"),
            onclick:()=>editor?.chain().focus().toggleItalic().run()
        },{
            label:"Underline",
            icon:Underline,
            isActive:editor?.isActive("underline"),
            onclick:()=>editor?.chain().focus().toggleUnderline().run()
        }
    ],[
        {
            label:"Comment",
            icon:MessageSquarePlusIcon,
            onclick:()=>editor?.chain().focus().addPendingComment().run(),
            isActive:editor?.isActive("liveblocksCommentMark")
        },{
            label:"List Todo",
            icon:ListTodoIcon,
            isActive:editor?.isActive("taskList"),
            onclick:()=>editor?.chain().focus().toggleTaskList().run()
        },{
            label:"Remove Formatting",
            icon:RemoveFormattingIcon,
            onclick:()=>editor?.chain().focus().unsetAllMarks().run()
        }
    ]];
    return(
        <div className="bg-[#f1f4f9] px-2.5 py-0.5 rounded-[24px] min-h-[40px] flex gap-x-0.5 items-center overflow-x-auto">
            {sections[0].map((item)=>(<Toolbarbutton key={item.label}{...item}/>))}
            <Separator orientation="vertical" className="h-6 bg-neutral-300"/>
            <FontFamilyButton/>
            <Separator orientation="vertical" className="h-6 bg-neutral-300"/>
            <HeadingLevelButton/>
            <Separator orientation="vertical" className="h-6 bg-neutral-300"/>
            <FontSizeButton/>
            <Separator orientation="vertical" className="h-6 bg-neutral-300"/>
            {sections[1].map((item)=>(<Toolbarbutton key={item.label}{...item}/>))}
            <Separator orientation="vertical" className="h-6 bg-neutral-300"/>
            <TextColorButton/>
            <HighlightColorButton/>
            <Separator orientation="vertical" className="h-6 bg-neutral-300"/>
            <LinkButton/>
            <ImageButton/>
            <AlignButton/>
            <LineHeightButton/>
            <ListButton/>
            {sections[2].map((item)=>(<Toolbarbutton key={item.label}{...item}/>))}

        </div>
    )
}