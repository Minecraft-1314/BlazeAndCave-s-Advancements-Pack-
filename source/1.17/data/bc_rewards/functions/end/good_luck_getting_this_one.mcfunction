execute if score reward bac_settings matches 1 run give @s minecraft:dragon_head 16
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +16 ","extra":[{"text":"block.minecraft.dragon_head"}]}
execute if score exp bac_settings matches 1 run xp add @s 555
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +555 ","extra":[{"text":"经验"}]}
#scoreboard players add @s bac_advancements 1
