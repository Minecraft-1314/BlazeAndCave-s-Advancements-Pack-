execute if score reward bac_settings matches 1 run give @s minecraft:phantom_membrane 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"item.minecraft.phantom_membrane"}]}
execute if score exp bac_settings matches 1 run xp add @s 100
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +100 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1
