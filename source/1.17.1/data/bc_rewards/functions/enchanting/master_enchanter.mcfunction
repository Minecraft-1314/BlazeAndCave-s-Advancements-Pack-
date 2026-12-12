execute if score reward bac_settings matches 1 run give @s minecraft:lapis_lazuli 32
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"item.minecraft.lapis_lazuli"}]}
execute if score exp bac_settings matches 1 run xp add @s 200
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +200 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1
